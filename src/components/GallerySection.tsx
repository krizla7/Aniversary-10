import { useRef } from 'react';
import { motion } from 'motion/react';
import { Images, RotateCcw } from 'lucide-react';
import { GALLERY_SLOTS } from '../data/anniversaryData';
import { PhotoSlot } from './PhotoSlot';

interface GallerySectionProps {
  photos: Record<string, string>;
  captions: Record<string, string>;
  extraSlotIds: string[];
  onCaptionChange: (id: string, value: string) => void;
  onRequestUpload: (photoId: string) => void;
  onMultiUpload: (files: FileList) => void;
  onRemovePhoto: (photoId: string) => void;
  onOpenLightbox: (photoId: string) => void;
  onResetPhotos: () => void;
}

export function GallerySection({
  photos,
  captions,
  extraSlotIds,
  onCaptionChange,
  onRequestUpload,
  onMultiUpload,
  onRemovePhoto,
  onOpenLightbox,
  onResetPhotos,
}: GallerySectionProps) {
  const multiInputRef = useRef<HTMLInputElement | null>(null);
  const hasAnyPhoto = Object.keys(photos).length > 0;

  const allSlots = [
    ...GALLERY_SLOTS,
    ...extraSlotIds.map((id, i) => ({
      id,
      label: `Memory ${String(GALLERY_SLOTS.length + i + 1).padStart(2, '0')}`,
      defaultCaption: 'Another favourite memory',
    })),
  ];

  return (
    <section id="gallery" className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-10 max-w-[680px] text-center"
      >
        <span className="mb-2 block text-xs tracking-[0.26em] uppercase text-[#dfc08a]">
          Chapter Four
        </span>
        <h2 className="font-serif-editorial mb-2 text-[clamp(2rem,4.8vw,3.1rem)] font-medium leading-[1.2] text-[#f9f3f0] [text-wrap:balance]">
          Little Moments, Big Memories.
        </h2>
        <p className="text-[15px] font-light leading-relaxed text-[#d5c6c3] sm:text-base">
          Select multiple photos at once or tap any card below. Tap any added photo to open it
          full-screen, and edit captions anytime.
        </p>
        <div className="gold-divider mx-auto mt-5" />
      </motion.div>

      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => multiInputRef.current?.click()}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#f4dfc0]/35 bg-gradient-to-br from-[#6e142a] to-[#b92d4d] px-5 py-2 text-xs font-medium tracking-[0.03em] text-white shadow-[0_8px_24px_rgba(185,45,77,0.35)] transition-transform hover:scale-[1.02]"
        >
          <Images className="h-4 w-4" />
          <span>Add Multiple Photos</span>
        </button>

        {hasAnyPhoto && (
          <button
            type="button"
            onClick={onResetPhotos}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#dfc08a]/25 bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-[0.03em] text-[#dfc08a] transition-colors hover:border-[#dfc08a]/55 hover:bg-[#dfc08a]/12"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Saved Photos</span>
          </button>
        )}

        <input
          ref={multiInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              onMultiUpload(e.target.files);
            }
            e.target.value = '';
          }}
          className="hidden"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {allSlots.map((slot, idx) => {
          const captionValue = captions[slot.id] ?? slot.defaultCaption;
          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: (idx % 4) * 0.06 }}
              className="rounded-2xl border border-[#dfc08a]/15 bg-[#120a0e]/75 p-3 transition-transform duration-300 hover:-translate-y-1 hover:border-[#dfc08a]/40"
            >
              <PhotoSlot
                photoId={slot.id}
                imageSrc={photos[slot.id]}
                placeholderLabel={slot.label}
                placeholderSub="Tap to add photo"
                caption={captionValue}
                aspectClass="aspect-[4/5]"
                onRequestUpload={onRequestUpload}
                onRemovePhoto={onRemovePhoto}
                onOpenLightbox={onOpenLightbox}
              />

              <input
                type="text"
                value={captionValue}
                onChange={(e) => onCaptionChange(slot.id, e.target.value)}
                aria-label={`Caption for ${slot.label}`}
                className="font-serif-editorial mt-2.5 w-full border-b border-transparent bg-transparent px-1.5 py-1 text-center text-base italic text-[#d5c6c3] transition-colors focus:border-[#dfc08a] focus:text-[#f4dfc0] focus:outline-none"
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
