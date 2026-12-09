import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { LOVE_LETTER_TEXT } from '../data/anniversaryData';

function segmentGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export function LoveLetterSection() {
  const graphemes = useMemo(() => segmentGraphemes(LOVE_LETTER_TEXT), []);
  const [displayedLength, setDisplayedLength] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted || isDone) return;

    if (displayedLength >= graphemes.length) {
      setIsDone(true);
      return;
    }

    const currentChar = graphemes[displayedLength];
    const delay = currentChar === '.' || currentChar === '—' ? 120 : currentChar === ',' ? 65 : 20;

    timerRef.current = window.setTimeout(() => {
      setDisplayedLength((prev) => prev + 1);
    }, delay);

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [hasStarted, isDone, displayedLength, graphemes]);

  const handleReplay = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setDisplayedLength(0);
    setIsDone(false);
    setHasStarted(true);
  };

  const handleShowAll = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setHasStarted(true);
    setDisplayedLength(graphemes.length);
    setIsDone(true);
  };

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-12 max-w-[680px] text-center"
      >
        <span className="mb-2 block text-xs tracking-[0.26em] uppercase text-[#dfc08a]">
          Chapter Two
        </span>
        <h2 className="font-cursive mb-2 text-[clamp(2.45rem,6vw,3.8rem)] leading-[1.16] text-[#f4dfc0]">
          A Letter From Me to You
        </h2>
        <p className="text-[15px] font-light leading-relaxed text-[#d5c6c3] sm:text-base">
          Some things deserve to be written down carefully so you never forget how deeply they are
          felt.
        </p>
        <div className="gold-divider mx-auto mt-5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[820px] rounded-[26px] border border-[#dfc08a]/25 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.82)] sm:p-12"
        style={{
          background:
            'radial-gradient(circle at top right, rgba(110, 20, 42, 0.22), transparent 52%), radial-gradient(circle at bottom left, rgba(223, 192, 138, 0.08), transparent 52%), rgba(17, 10, 14, 0.84)',
        }}
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#dfc08a]/15 pb-5">
          <span className="font-cursive text-[clamp(2rem,4.5vw,2.75rem)] text-[#f4dfc0]">
            My Dearest Precious,
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleReplay}
              className="min-h-[38px] rounded-full border border-[#dfc08a]/20 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-[0.03em] text-[#dfc08a] transition-colors hover:border-[#dfc08a]/55 hover:bg-[#dfc08a]/12"
            >
              Replay Letter
            </button>
            <button
              type="button"
              onClick={handleShowAll}
              className="min-h-[38px] rounded-full border border-[#dfc08a]/20 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-[0.03em] text-[#dfc08a] transition-colors hover:border-[#dfc08a]/55 hover:bg-[#dfc08a]/12"
            >
              Show Full Letter
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          className="font-serif-editorial min-h-[290px] whitespace-pre-wrap text-[clamp(1.14rem,2.3vw,1.3rem)] leading-[1.9] text-[#f9f3f0]"
        >
          {graphemes.slice(0, displayedLength).join('')}
          {!isDone && (
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-pulse bg-[#dfc08a] align-text-bottom"
            />
          )}
        </div>

        <div
          className={`font-cursive mt-8 text-[clamp(1.95rem,4.2vw,2.55rem)] leading-[1.3] text-[#e07a90] transition-all duration-700 ${
            isDone ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          With all my love,
          <br />
          Chris ❤️
        </div>
      </motion.div>
    </section>
  );
}
