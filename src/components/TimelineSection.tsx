import { motion } from 'motion/react';
import { TIMELINE_MILESTONES } from '../data/anniversaryData';
import { PhotoSlot } from './PhotoSlot';

interface TimelineSectionProps {
  photos: Record<string, string>;
  onRequestUpload: (photoId: string) => void;
  onRemovePhoto: (photoId: string) => void;
  onOpenLightbox: (photoId: string) => void;
}

export function TimelineSection({
  photos,
  onRequestUpload,
  onRemovePhoto,
  onOpenLightbox,
}: TimelineSectionProps) {
  return (
    <section id="story" className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-14 max-w-[680px] text-center"
      >
        <span className="mb-2 block text-xs tracking-[0.26em] uppercase text-[#dfc08a]">
          Chapter One
        </span>
        <h2 className="font-cursive mb-2 text-[clamp(2.45rem,6vw,3.8rem)] leading-[1.16] text-[#f4dfc0]">
          Our Love Story
        </h2>
        <p className="text-[15px] font-light leading-relaxed text-[#d5c6c3] sm:text-base">
          Every stage of these ten months has shaped who we are together — from the very beginning
          to where we stand today.
        </p>
        <div className="gold-divider mx-auto mt-5" />
      </motion.div>

      <div className="relative mx-auto max-w-[980px] py-2">
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-5 w-[1px] bg-gradient-to-b from-transparent via-[#dfc08a]/40 to-transparent lg:left-1/2 lg:-translate-x-1/2"
        />

        <div className="flex flex-col gap-10">
          {TIMELINE_MILESTONES.map((milestone, index) => {
            const isEven = index % 2 === 1;
            return (
              <motion.article
                key={milestone.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className={`relative pl-12 lg:w-1/2 lg:pl-0 ${
                  isEven ? 'lg:ml-auto lg:pl-10' : 'lg:mr-auto lg:pr-10'
                }`}
              >
                {/* Node Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-7 left-[11px] z-[2] h-[18px] w-[18px] rounded-full border-2 border-[#dfc08a] bg-[#070507] shadow-[0_0_16px_rgba(223,192,138,0.55)] ${
                    isEven ? 'lg:-left-[9px]' : 'lg:left-auto lg:-right-[9px]'
                  }`}
                />

                <div className="glass-surface rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#dfc08a]/35">
                  <span className="mb-1.5 block text-xs tracking-[0.18em] uppercase text-[#e07a90]">
                    {milestone.chapter}
                  </span>
                  <h3 className="font-serif-editorial mb-2.5 text-2xl font-semibold text-[#f4dfc0]">
                    {milestone.title}
                  </h3>
                  <p className="mb-5 text-[15px] leading-[1.7] text-[#d5c6c3]">
                    {milestone.description}
                  </p>

                  <PhotoSlot
                    photoId={milestone.id}
                    imageSrc={photos[milestone.id]}
                    placeholderLabel={milestone.placeholderLabel}
                    caption={milestone.defaultCaption}
                    onRequestUpload={onRequestUpload}
                    onRemovePhoto={onRemovePhoto}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
