import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { REASONS_LIST } from '../data/anniversaryData';

export function ReasonsSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggleCard = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="reasons" className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-14 max-w-[680px] text-center"
      >
        <span className="mb-2 block text-xs tracking-[0.26em] uppercase text-[#dfc08a]">
          Chapter Three
        </span>
        <h2 className="font-serif-editorial mb-2 text-[clamp(2rem,4.8vw,3.1rem)] font-medium leading-[1.2] text-[#f9f3f0] [text-wrap:balance]">
          10 Reasons Why You&apos;re Special to Me
        </h2>
        <p className="text-[15px] font-light leading-relaxed text-[#d5c6c3] sm:text-base">
          Tap each card to uncover ten things I genuinely admire and appreciate about you.
        </p>
        <div className="gold-divider mx-auto mt-5" />
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {REASONS_LIST.map((reason, idx) => {
          const isActive = Boolean(openIndices[idx]);
          return (
            <motion.div
              key={reason.number}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              onClick={() => toggleCard(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(idx);
                }
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: (idx % 5) * 0.06 }}
              className={`group relative flex min-h-[215px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc08a] ${
                isActive
                  ? '-translate-y-1 border-[#dfc08a]/50 shadow-[0_20px_45px_rgba(0,0,0,0.65),0_0_24px_rgba(185,45,77,0.22)]'
                  : 'border-[#dfc08a]/15 hover:-translate-y-1 hover:border-[#dfc08a]/40'
              }`}
              style={{
                background:
                  'linear-gradient(155deg, rgba(30, 15, 22, 0.8), rgba(14, 8, 11, 0.92))',
              }}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at top right, rgba(224, 122, 144, 0.16), transparent 60%)',
                }}
              />

              <div className="relative flex items-center justify-between">
                <span
                  className={`font-serif-editorial text-3xl font-semibold leading-none tabular-nums transition-colors duration-300 ${
                    isActive
                      ? 'text-[#dfc08a]'
                      : 'text-[#dfc08a]/45 group-hover:text-[#dfc08a]'
                  }`}
                >
                  {reason.number}
                </span>
                <Heart
                  className={`h-4 w-4 text-[#e07a90] transition-transform duration-300 ${
                    isActive ? 'scale-125 fill-[#e07a90]' : 'group-hover:scale-110'
                  }`}
                />
              </div>

              <div className="relative mt-4">
                <h3 className="font-serif-editorial mb-2 text-[1.35rem] font-semibold leading-snug text-[#f4dfc0]">
                  {reason.title}
                </h3>

                <div
                  className={`overflow-hidden text-sm leading-relaxed text-[#d5c6c3] transition-all duration-500 ${
                    isActive ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  {reason.description}
                </div>

                {!isActive && (
                  <span className="mt-2 block text-[11px] tracking-[0.14em] uppercase text-[#9e8a89]">
                    Tap to reveal
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
