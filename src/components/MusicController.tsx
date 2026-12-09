import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { loadAudioTrack, saveAudioTrack } from '../utils/storage';

interface MusicControllerProps {
  visible: boolean;
  isPlaying: boolean;
  onTogglePlay: (next?: boolean) => void;
  onNotify: (msg: string) => void;
  onAudioChange?: (track: { name: string; dataUrl: string } | null) => void;
}

const MELODY_CHORDS: number[][] = [
  [174.61, 261.63, 349.23, 440.0],
  [174.61, 261.63, 349.23, 523.25],
  [146.83, 220.0, 293.66, 440.0],
  [146.83, 220.0, 349.23, 523.25],
  [116.54, 233.08, 293.66, 349.23],
  [116.54, 233.08, 293.66, 440.0],
  [130.81, 261.63, 329.63, 392.0],
  [130.81, 261.63, 329.63, 440.0],
];

export function MusicController({
  visible,
  isPlaying,
  onTogglePlay,
  onNotify,
  onAudioChange,
}: MusicControllerProps) {
  const [trackName, setTrackName] = useState('PARTYNEXTDOOR — Only You');
  const [customSrc, setCustomSrc] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioInputRef = useRef<HTMLInputElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const chordIdxRef = useRef(0);

  // Restore saved custom song on mount
  useEffect(() => {
    let active = true;
    loadAudioTrack().then((saved) => {
      if (active && saved) {
        setTrackName(saved.name);
        setCustomSrc(saved.dataUrl);
        onAudioChange?.(saved);
      }
    });
    return () => {
      active = false;
    };
  }, [onAudioChange]);

  const playChord = (freqs: number[]) => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, now);

      const offset = idx * 0.16;
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.075 : 0.04, now + offset + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 3.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(now + offset);
      osc.stop(now + offset + 3.2);
    });
  };

  useEffect(() => {
    const stopSynth = () => {
      if (synthTimerRef.current !== null) {
        window.clearInterval(synthTimerRef.current);
        synthTimerRef.current = null;
      }
    };

    if (customSrc && audioRef.current) {
      stopSynth();
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          onTogglePlay(false);
        });
      } else {
        audioRef.current.pause();
      }
      return stopSynth;
    }

    if (isPlaying) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return stopSynth;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
        const master = audioCtxRef.current.createGain();
        master.gain.value = 0.55;
        master.connect(audioCtxRef.current.destination);
        masterGainRef.current = master;
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }

      stopSynth();
      playChord(MELODY_CHORDS[chordIdxRef.current % MELODY_CHORDS.length]);
      chordIdxRef.current += 1;

      synthTimerRef.current = window.setInterval(() => {
        playChord(MELODY_CHORDS[chordIdxRef.current % MELODY_CHORDS.length]);
        chordIdxRef.current += 1;
      }, 2500);
    } else {
      stopSynth();
    }

    return stopSynth;
  }, [isPlaying, customSrc, onTogglePlay]);

  const handleUploadSong = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const cleanName = file.name.replace(/\.[^/.]+$/, '') || 'PARTYNEXTDOOR — Only You';
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = String(ev.target?.result || '');
      if (!dataUrl) return;
      setCustomSrc(dataUrl);
      setTrackName(cleanName);
      onTogglePlay(true);
      await saveAudioTrack(cleanName, dataUrl);
      onAudioChange?.({ name: cleanName, dataUrl });
      onNotify(`Now playing "${cleanName}"`);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-[880] flex items-center gap-2.5 rounded-full border border-[#dfc08a]/25 bg-[#120a0e]/85 px-3 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.72)] backdrop-blur-xl transition-all duration-700 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      aria-label="Ambient background music controls"
    >
      <button
        type="button"
        onClick={() => onTogglePlay(!isPlaying)}
        aria-label={isPlaying ? 'Pause romantic music' : 'Play romantic music'}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6e142a] to-[#b92d4d] text-white shadow-[0_4px_16px_rgba(185,45,77,0.45)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc08a]"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
      </button>

      <div className="flex min-w-0 max-w-[140px] flex-col pr-1 sm:max-w-[185px]">
        <span className="truncate text-xs font-medium text-[#f4dfc0]">{trackName}</span>
        <span className="flex items-center gap-1.5 text-[11px] text-[#9e8a89]">
          <span className="inline-flex h-2.5 items-end gap-[2px]" aria-hidden="true">
            <span
              className={`h-full w-[2px] rounded-full bg-[#e07a90] ${
                isPlaying ? 'eq-bar-1' : 'scale-y-[0.35]'
              }`}
            />
            <span
              className={`h-full w-[2px] rounded-full bg-[#e07a90] ${
                isPlaying ? 'eq-bar-2' : 'scale-y-[0.55]'
              }`}
            />
            <span
              className={`h-full w-[2px] rounded-full bg-[#e07a90] ${
                isPlaying ? 'eq-bar-3' : 'scale-y-[0.35]'
              }`}
            />
          </span>
          <span className="truncate">
            {customSrc ? (isPlaying ? 'Playing' : 'Paused') : 'Tap ♪ to load MP3'}
          </span>
        </span>
      </div>

      <button
        type="button"
        onClick={() => audioInputRef.current?.click()}
        title="Attach PARTYNEXTDOOR - Only You (.mp3, .m4a, .wav)"
        aria-label="Attach song file"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dfc08a]/25 bg-white/[0.04] text-[#dfc08a] transition-colors duration-200 hover:bg-[#dfc08a]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc08a]"
      >
        <Music className="h-4 w-4" />
      </button>

      <input
        ref={audioInputRef}
        type="file"
        accept="audio/*"
        onChange={handleUploadSong}
        className="hidden"
      />
      <audio ref={audioRef} src={customSrc || undefined} loop />
    </div>
  );
}
