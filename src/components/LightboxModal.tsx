import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  id: string;
  src: string;
  caption: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const touchStartXRef = useRef(0);
  const isOpen = currentIndex !== null && items.length > 0;
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !currentItem || currentIndex === null) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex + 1) % items.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Memory photo viewer"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartXRef.current = e.changedTouches[0].screenX;
      }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].screenX - touchStartXRef.current;
        if (Math.abs(diff) > 45) {
          onNavigate(
            diff < 0
              ? (currentIndex + 1) % items.length
              : (currentIndex - 1 + items.length) % items.length
          );
        }
      }}
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#050305]/94 p-4 backdrop-blur-xl sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="fixed top-4 right-4 z-[1210] flex h-11 w-11 items-center justify-center rounded-full border border-[#dfc08a]/25 bg-white/10 text-white transition-colors hover:bg-[#6e142a]"
      >
        <X className="h-5 w-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="fixed bottom-6 left-1/4 z-[1210] flex h-11 w-11 items-center justify-center rounded-full border border-[#dfc08a]/25 bg-[#120a0e]/85 text-[#f4dfc0] transition-colors hover:bg-[#6e142a] sm:top-1/2 sm:bottom-auto sm:left-5 sm:-translate-y-1/2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="fixed right-1/4 bottom-6 z-[1210] flex h-11 w-11 items-center justify-center rounded-full border border-[#dfc08a]/25 bg-[#120a0e]/85 text-[#f4dfc0] transition-colors hover:bg-[#6e142a] sm:top-1/2 sm:right-5 sm:bottom-auto sm:-translate-y-1/2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-w-[900px] flex-col items-center gap-4"
      >
        <img
          src={currentItem.src}
          alt={currentItem.caption}
          referrerPolicy="no-referrer"
          className="max-h-[75vh] max-w-full rounded-2xl border border-[#dfc08a]/30 object-contain shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
        />
        {currentItem.caption && (
          <p className="font-serif-editorial text-center text-xl italic text-[#f4dfc0]">
            {currentItem.caption}
          </p>
        )}
      </div>
    </div>
  );
}
