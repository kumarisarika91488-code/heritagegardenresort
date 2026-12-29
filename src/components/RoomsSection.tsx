import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EditableRoom,
  useMediaUrl,
  useSiteData,
} from '../context/SiteDataContext';
import { Reveal } from './Reveal';

interface RoomsSectionProps {
  onViewRoom: (room: EditableRoom) => void;
  onEnquireRoom: (presetTopic?: string) => void;
}

const RoomCard: React.FC<{
  room: EditableRoom;
  index: number;
  onViewRoom: (room: EditableRoom) => void;
  onEnquireRoom: (presetTopic?: string) => void;
}> = ({ room, index, onViewRoom, onEnquireRoom }) => {
  const imageUrl = useMediaUrl(room.image);

  return (
    <Reveal delayMs={(index % 3) * 80} className="flex flex-col group">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E4D8] rounded-[2px]">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={room.imageAlt || room.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={`w-full h-full object-cover ${
              room.imagePosition || 'object-center'
            } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]`}
          />
        )}
      </div>

      <div className="pt-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#7D6234] mb-2">
          <div className="flex items-center gap-2">
            <span className="tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{room.subtitle || 'Accommodation'}</span>
          </div>
          {room.price && (
            <span className="text-[#123D29] font-semibold tracking-[0.06em] normal-case tabular-nums">
              {room.price}
            </span>
          )}
        </div>

        <h3 className="font-display text-[25px] leading-[1.2] font-normal text-[#123D29]">
          {room.name}
        </h3>

        <p className="mt-3 text-[14px] leading-[1.7] text-[#4A5B52] flex-1">
          {room.description}
        </p>

        <p className="mt-4 pt-4 border-t border-[#123D29]/10 text-[12px] text-[#5A6B62]">
          {room.price
            ? `Tariff: ${room.price}`
            : room.amenitiesNote ||
              'Verified amenity list and current tariff provided on enquiry.'}
        </p>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onViewRoom(room)}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center border border-[#123D29]/22 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer transition-colors duration-200"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => onEnquireRoom(room.presetTopic || 'room-stay')}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] border border-[#B99A62]/70 rounded-[2px] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer transition-colors duration-200"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-3 h-3 text-[#B99A62]" strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </Reveal>
  );
};

export const RoomsSection: React.FC<RoomsSectionProps> = ({
  onViewRoom,
  onEnquireRoom,
}) => {
  const { siteData } = useSiteData();

  return (
    <section
      id="rooms"
      className="py-20 sm:py-24 lg:py-32 bg-[#FDFCF8] border-t border-[#123D29]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                Accommodation
              </p>
            </div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
              Your Private Space of Comfort
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#4A5B52] max-w-md lg:text-right">
            Discover comfortable accommodation designed to make every stay memorable.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9">
          {siteData.rooms.map((room, index) => (
            <RoomCard
              key={room.id}
              room={room}
              index={index}
              onViewRoom={onViewRoom}
              onEnquireRoom={onEnquireRoom}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
