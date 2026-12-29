import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface CtaBandSectionProps {
  onBookStay: () => void;
  onContactTeam: () => void;
}

export const CtaBandSection: React.FC<CtaBandSectionProps> = ({
  onBookStay,
  onContactTeam,
}) => {
  return (
    <section className="relative py-24 sm:py-28 bg-[#123D29] text-[#F8F7F1] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B99A62]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B99A62]/50 to-transparent"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="block h-px w-10 bg-[#B99A62]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E6D5B3]">
              Heritage Garden Resort
            </span>
            <span className="block h-px w-10 bg-[#B99A62]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.12] font-normal text-[#FFFFFF] text-balance">
            Make Your Moments Memorable
          </h2>

          <p className="mt-5 text-[15.5px] leading-[1.75] text-[#EAE5D8]/90">
            Whether you are planning a relaxing stay or a special celebration,
            Heritage Garden Resort welcomes you.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBookStay}
              className="group min-h-[48px] inline-flex items-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F8F7F1] text-[#123D29] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200 active:scale-[0.985]"
            >
              <span>Book Your Stay</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onContactTeam}
              className="min-h-[48px] inline-flex items-center gap-2 bg-transparent hover:bg-[#183F2C] text-[#FFFFFF] border border-[#B99A62]/75 hover:border-[#B99A62] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-colors duration-200"
            >
              <span>Contact Our Team</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
