import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Heart } from 'lucide-react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { FinaleSection } from './components/FinaleSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LightboxItem, LightboxModal } from './components/LightboxModal';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MomentsSection } from './components/MomentsSection';
import { MusicController } from './components/MusicController';
import { Navbar } from './components/Navbar';
import { OpeningScreen } from './components/OpeningScreen';
import { PromisesSection } from './components/PromisesSection';
import { ReasonsSection } from './components/ReasonsSection';
import { TimelineSection } from './components/TimelineSection';
import { GALLERY_SLOTS, TIMELINE_MILESTONES } from './data/anniversaryData';
import { downloadStandaloneHtml } from './utils/exportKeepsakeHtml';
import {
  clearAllMediaPhotos,
  compressImageFile,
  loadAllMediaPhotos,
  loadCaptions,
  loadExtraGalleryIds,
  saveCaptions,
  saveExtraGalleryIds,
  saveMediaItem,
} from './utils/storage';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [captions, setCaptions] = useState<Record<string, string>>(() => loadCaptions());
  const [extraGalleryIds, setExtraGalleryIds] = useState<string[]>(() => loadExtraGalleryIds());
  const [audioTrack, setAudioTrack] = useState<{ name: string; dataUrl: string } | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const uploadTargetIdRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 3000);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloaderDone(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;
    loadAllMediaPhotos().then((loaded) => {
      if (active && Object.keys(loaded).length > 0) {
        setPhotos(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!surpriseOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [surpriseOpened]);

  const handleOpenSurprise = () => {
    setSurpriseOpened(true);
    setIsMusicPlaying(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleToggleMusic = useCallback((next?: boolean) => {
    setIsMusicPlaying((prev) => (typeof next === 'boolean' ? next : !prev));
  }, []);

  const handleRequestUpload = useCallback((photoId: string) => {
    uploadTargetIdRef.current = photoId;
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  }, []);

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = uploadTargetIdRef.current;
    if (!file || !targetId) return;

    try {
      const dataUrl = await compressImageFile(file);
      setPhotos((prev) => ({ ...prev, [targetId]: dataUrl }));
      await saveMediaItem(`photo:${targetId}`, dataUrl);
      showToast('Photo added and saved ❤️');
    } catch {
      showToast('Could not read that image. Please try another photo.');
    }
  };

  const handleMultiUpload = useCallback(
    async (fileList: FileList) => {
      const files = Array.from(fileList);
      if (!files.length) return;

      const currentGalleryIds = [...GALLERY_SLOTS.map((g) => g.id), ...extraGalleryIds];
      const emptyIds = currentGalleryIds.filter((id) => !photos[id]);

      const newExtraIds: string[] = [];
      const newPhotos: Record<string, string> = {};
      let nextIndex = currentGalleryIds.length + 1;

      for (const file of files) {
        try {
          const dataUrl = await compressImageFile(file);
          let targetId = emptyIds.shift();
          if (!targetId) {
            targetId = `gallery-extra-${Date.now()}-${nextIndex++}`;
            newExtraIds.push(targetId);
          }
          newPhotos[targetId] = dataUrl;
          await saveMediaItem(`photo:${targetId}`, dataUrl);
        } catch {
          // Skip invalid files cleanly
        }
      }

      const addedCount = Object.keys(newPhotos).length;
      if (addedCount > 0) {
        setPhotos((prev) => ({ ...prev, ...newPhotos }));
        if (newExtraIds.length > 0) {
          setExtraGalleryIds((prev) => {
            const updated = [...prev, ...newExtraIds];
            saveExtraGalleryIds(updated);
            return updated;
          });
        }
        showToast(
          addedCount === 1
            ? '1 photo added and saved ❤️'
            : `${addedCount} photos added and saved ❤️`
        );
      } else {
        showToast('Could not read the selected images.');
      }
    },
    [extraGalleryIds, photos, showToast]
  );

  const handleRemovePhoto = useCallback(
    async (photoId: string) => {
      const nextPhotos = { ...photos };
      delete nextPhotos[photoId];
      setPhotos(nextPhotos);

      // Re-sync storage
      await clearAllMediaPhotos();
      for (const [k, val] of Object.entries(nextPhotos)) {
        await saveMediaItem(`photo:${k}`, val);
      }
      showToast('Photo removed.');
    },
    [photos, showToast]
  );

  const handleCaptionChange = useCallback((id: string, value: string) => {
    setCaptions((prev) => {
      const next = { ...prev, [id]: value };
      saveCaptions(next);
      return next;
    });
  }, []);

  const handleResetPhotos = useCallback(async () => {
    setPhotos({});
    setExtraGalleryIds([]);
    saveExtraGalleryIds([]);
    await clearAllMediaPhotos();
    showToast('All photo placeholders reset.');
  }, [showToast]);

  const lightboxItems: LightboxItem[] = useMemo(() => {
    const orderedIds = [
      ...TIMELINE_MILESTONES.map((m) => ({ id: m.id, defaultCaption: m.defaultCaption })),
      ...GALLERY_SLOTS.map((g) => ({ id: g.id, defaultCaption: g.defaultCaption })),
      ...extraGalleryIds.map((id) => ({ id, defaultCaption: 'Another favourite memory' })),
    ];

    return orderedIds
      .filter((entry) => Boolean(photos[entry.id]))
      .map((entry) => ({
        id: entry.id,
        src: photos[entry.id],
        caption: captions[entry.id] ?? entry.defaultCaption,
      }));
  }, [photos, captions, extraGalleryIds]);

  const handleOpenLightbox = useCallback(
    (photoId: string) => {
      const idx = lightboxItems.findIndex((item) => item.id === photoId);
      if (idx >= 0) {
        setLightboxIndex(idx);
      }
    },
    [lightboxItems]
  );

  const handleExportHtml = () => {
    downloadStandaloneHtml(photos, captions, extraGalleryIds, audioTrack);
    showToast('Standalone HTML keepsake downloaded ❤️');
  };

  return (
    <div className="relative min-h-screen bg-[#070507] text-[#f9f3f0]">
      <div
        role="status"
        aria-label="Loading anniversary surprise"
        className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-[#070507] transition-all duration-700 ${
          preloaderDone ? 'pointer-events-none invisible opacity-0' : 'visible opacity-100'
        }`}
      >
        <Heart className="animate-heartbeat h-12 w-12 fill-[#e07a90] text-[#e07a90] drop-shadow-[0_0_20px_rgba(224,122,144,0.55)]" />
        <p className="font-serif-editorial text-base tracking-[0.26em] uppercase text-[#dfc08a]/90">
          Preparing Something Special
        </p>
      </div>

      <AmbientCanvas />

      <OpeningScreen isOpen={surpriseOpened} onEnter={handleOpenSurprise} />

      <Navbar visible={surpriseOpened} />

      <MusicController
        visible={surpriseOpened}
        isPlaying={isMusicPlaying}
        onTogglePlay={handleToggleMusic}
        onNotify={showToast}
        onAudioChange={setAudioTrack}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelected}
        className="hidden"
      />

      <main
        className={`relative z-[5] transition-opacity duration-1000 ${
          surpriseOpened ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <HeroSection />

        <TimelineSection
          photos={photos}
          onRequestUpload={handleRequestUpload}
          onRemovePhoto={handleRemovePhoto}
          onOpenLightbox={handleOpenLightbox}
        />

        <LoveLetterSection />

        <ReasonsSection />

        <GallerySection
          photos={photos}
          captions={captions}
          extraSlotIds={extraGalleryIds}
          onCaptionChange={handleCaptionChange}
          onRequestUpload={handleRequestUpload}
          onMultiUpload={handleMultiUpload}
          onRemovePhoto={handleRemovePhoto}
          onOpenLightbox={handleOpenLightbox}
          onResetPhotos={handleResetPhotos}
        />

        <MomentsSection />

        <PromisesSection />

        <FinaleSection />
      </main>

      <footer
        className={`relative z-[5] border-t border-[#dfc08a]/10 px-4 pt-8 pb-20 text-center transition-opacity duration-700 ${
          surpriseOpened ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="text-xs text-[#9e8a89]">
          Made with all my heart by Chris for Precious <span aria-hidden="true">·</span> Celebrating
          10 Months ❤️
        </p>
        <button
          type="button"
          onClick={handleExportHtml}
          className="mt-4 inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#dfc08a]/25 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-[#dfc08a] transition-colors hover:border-[#dfc08a]/55 hover:bg-[#dfc08a]/12"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download Single-File HTML Keepsake</span>
        </button>
      </footer>

      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-20 left-1/2 z-[1500] max-w-[90vw] -translate-x-1/2 rounded-full border border-[#dfc08a] bg-[#180c11]/95 px-5 py-2.5 text-center text-sm text-[#f4dfc0] shadow-[0_12px_35px_rgba(0,0,0,0.75)] transition-all duration-300 ${
          toastMsg ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        {toastMsg}
      </div>
    </div>
  );
}
