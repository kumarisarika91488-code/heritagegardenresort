import React, { useEffect } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import {
  EditableRoom,
  useMediaUrl,
  useSiteData,
} from '../context/SiteDataContext';

interface RoomDetailModalProps {
  room: EditableRoom | null;
  onClose: () => void;
  onEnquire: (presetTopic?: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  onClose,
  onEnquire,
}) => {
  const { contactLinks } = useSiteData();
  const imageUrl = useMediaUrl(room?.image);

  useEffect(() => {
    if (!room) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [room, onClose]);

  if (!room) return null;

  const whatsappRoomUrl = contactLinks.buildWhatsappHref(
    `Hello Heritage Garden Resort, I would like to enquire about the ${room.name} (tariff, amenities, and availability).`
  );

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0D271B]/60 backdrop-blur-[2px] animate-backdrop-fade"
      />

      <div className="relative z-10 w-full max-w-[780px] max-h-[90dvh] overflow-y-auto bg-[#FDFCF8] border border-[#B99A62]/35 border-t-[2px] border-t-[#B99A62] rounded-[2px] shadow-[0_32px_72px_-20px_rgba(18,61,41,0.3)] animate-modal-reveal">
        <div className="relative aspect-[16/9] bg-[#E8E4D8] overflow-hidden">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={room.imageAlt || room.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center bg-[#F8F7F1]/95 text-[#123D29] hover:bg-[#FFFFFF] rounded-[2px] cursor-pointer transition-colors shadow-sm"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="p-7 sm:p-9">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7D6234] mb-2">
            {room.subtitle || 'Accommodation'} ·{' '}
            {room.price ? room.price : 'Tariff on Enquiry'}
          </p>
          <h3
            id="room-modal-title"
            className="font-display text-[30px] leading-[1.15] font-normal text-[#123D29]"
          >
            {room.name}
          </h3>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-[#4A5B52]">
            {room.fullDescription || room.description}
          </p>

          {room.details && room.details.length > 0 && (
            <ul className="mt-6 pt-5 border-t border-[#123D29]/10 space-y-2.5 text-[13.5px] text-[#2D4438]">
              {room.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-2.5 h-px bg-[#B99A62] shrink-0"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(room.presetTopic || 'room-stay');
              }}
              className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-6 py-3 text-[11.5px] font-medium uppercase tracking-[0.15em] cursor-pointer transition-colors"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B99A62]" strokeWidth={1.7} />
            </button>
            <a
              href={whatsappRoomUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 border border-[#123D29]/22 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-6 py-3 text-[11.5px] font-medium uppercase tracking-[0.14em] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#7D6234]" strokeWidth={1.6} />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
