import React, { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

const DHANBAD_REGION_CENTER: LatLngLiteral = {
  lat: 23.805,
  lng: 86.385,
};

interface ResortMarkerProps {
  onResolvedCenter: (center: LatLngLiteral) => void;
}

const ResortPinWithLookup: React.FC<ResortMarkerProps> = ({
  onResolvedCenter,
}) => {
  const { contactLinks, siteData } = useSiteData();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);
  const [pinPosition, setPinPosition] = useState<LatLngLiteral | null>(null);
  const [placeLabel, setPlaceLabel] = useState<string>(contactLinks.fullAddress);
  const lastQueriedRef = useRef<string>('');
  const onResolvedRef = useRef(onResolvedCenter);
  onResolvedRef.current = onResolvedCenter;

  useEffect(() => {
    setPlaceLabel(contactLinks.fullAddress);
  }, [contactLinks.fullAddress]);

  useEffect(() => {
    if (!placesLib) return;
    const query = `Heritage Garden Resort, ${contactLinks.fullAddress}`;
    if (lastQueriedRef.current === query) return;
    lastQueriedRef.current = query;

    let cancelled = false;
    (async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'location', 'formattedAddress'],
          maxResultCount: 1,
        });
        if (cancelled) return;
        const found = places?.[0];
        if (found?.location) {
          const coords = {
            lat: found.location.lat(),
            lng: found.location.lng(),
          };
          setPinPosition(coords);
          if (found.formattedAddress) {
            setPlaceLabel(found.formattedAddress);
          }
          onResolvedRef.current(coords);
        }
      } catch (err) {
        const msg = String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [placesLib, contactLinks.fullAddress]);

  const activePosition = pinPosition ?? DHANBAD_REGION_CENTER;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={activePosition}
        title={siteData.contact.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#123D29"
          borderColor="#B99A62"
          glyphColor="#F8F7F1"
          scale={1.15}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#123D29]">
            <p className="font-display text-[15px] font-medium">
              Heritage Garden Resort
            </p>
            <p className="mt-1 text-[12px] leading-[1.45] text-[#4A5B52]">
              {placeLabel}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const ResortMap: React.FC = () => {
  const { contactLinks } = useSiteData();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [mapCenter, setMapCenter] = useState<LatLngLiteral>(
    DHANBAD_REGION_CENTER
  );
  const [mapZoom, setMapZoom] = useState(12);

  if (!apiKey) {
    return (
      <div className="w-full h-[360px] sm:h-[400px] bg-[#E8E4D8] border border-[#123D29]/12 rounded-[2px] flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#7D6234] mb-3" strokeWidth={1.5} />
        <p className="font-display text-[22px] text-[#123D29]">
          Dhanbad, Jharkhand
        </p>
        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4A5B52] max-w-sm">
          {contactLinks.fullAddress}
        </p>
        <a
          href={contactLinks.googleMapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 bg-[#123D29] text-[#FFFFFF] border border-[#B99A62]/70 rounded-[2px] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#B99A62]" strokeWidth={1.6} />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[360px] sm:h-[400px] rounded-[2px] overflow-hidden border border-[#123D29]/14 bg-[#E8E4D8]">
      <APIProvider
        apiKey={apiKey}
        libraries={['marker', 'places']}
        language="en"
        region="IN"
      >
        <GoogleMap
          mapId="DEMO_MAP_ID"
          center={mapCenter}
          zoom={mapZoom}
          onCenterChanged={(ev) => {
            const c = ev.detail.center;
            if (c) setMapCenter(c);
          }}
          onZoomChanged={(ev) => {
            if (typeof ev.detail.zoom === 'number') setMapZoom(ev.detail.zoom);
          }}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <ResortPinWithLookup
            onResolvedCenter={(coords) => {
              setMapCenter(coords);
              setMapZoom(14);
            }}
          />
        </GoogleMap>
      </APIProvider>

      <a
        href={contactLinks.googleMapsSearchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 bg-[#FDFCF8]/95 hover:bg-[#FFFFFF] text-[#123D29] border border-[#B99A62]/45 rounded-[2px] px-3.5 py-2 text-[11px] font-medium tracking-[0.08em] uppercase shadow-sm transition-colors"
      >
        <span>Directions</span>
        <ExternalLink className="w-3 h-3 text-[#7D6234]" strokeWidth={1.7} />
      </a>
    </div>
  );
};
