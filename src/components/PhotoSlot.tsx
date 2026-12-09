import { ImagePlus, RefreshCw, X } from 'lucide-react';

interface PhotoSlotProps {
  photoId: string;
  imageSrc?: string;
  placeholderLabel: string;
  placeholderSub?: string;
  caption: string;
  aspectClass?: string;
  onRequestUpload: (photoId: string) => void;
  onOpenLightbox: (photoId: string) => void;
  onRemovePhoto?: (photoId: string) => void;
}

export function PhotoSlot({
  photoId,
  imageSrc,
  placeholderLabel,
  placeholderSub = 'Tap to upload from your device',
  caption,
  aspectClass = 'aspect-[16/10]',
  onRequestUpload,
  onOpenLightbox,
  onRemovePhoto,
}: PhotoSlotProps) {
  const hasImage = Boolean(imageSrc);

  const handleContainerClick = () => {
    if (hasImage) {
      onOpenLightbox(photoId);
    } else {
      onRequestUpload(photoId);
    }
  };

  const handleReplaceClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onRequestUpload(photoId);
  };

  const handleRemoveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onRemovePhoto?.(photoId);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleContainerClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleContainerClick();
        }
      }}
      aria-label={hasImage ? `View photo: ${caption}` : `Upload photo for ${placeholderLabel}`}
      className={`group relative flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc08a] ${aspectClass} ${
        hasImage
          ? 'border border-[#dfc08a]/25 bg-[#0e080b]'
          : 'border border-dashed border-[#dfc08a]/30 bg-[#0e080b]/80 hover:border-[#dfc08a]/70'
      }`}
      style={
        !hasImage
          ? {
              backgroundImage:
                'radial-gradient(circle at 28% 28%, rgba(110, 20, 42, 0.28), transparent 62%)',
            }
          : undefined
      }
    >
      {hasImage ? (
        <>
          <img
            src={imageSrc}
            alt={caption}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="absolute top-2.5 right-2.5 z-[4] flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReplaceClick}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#dfc08a]/40 bg-[#090507]/80 px-3 py-1 text-xs font-medium text-[#f4dfc0] backdrop-blur-md transition-colors hover:bg-[#6e142a]"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Change</span>
            </button>
            {onRemovePhoto && (
              <button
                type="button"
                onClick={handleRemoveClick}
                aria-label="Remove photo"
                title="Remove photo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#dfc08a]/35 bg-[#090507]/80 text-[#f4dfc0] backdrop-blur-md transition-colors hover:bg-[#b92d4d]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="pointer-events-none flex flex-col items-center px-4 text-center">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#dfc08a]/25 bg-[#dfc08a]/10 text-[#dfc08a]">
            <ImagePlus className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium text-[#f4dfc0]">{placeholderLabel}</span>
          <span className="mt-0.5 text-xs text-[#9e8a89]">{placeholderSub}</span>
        </div>
      )}
    </div>
  );
}
