import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAVOURITE_MOMENTS } from '../data/anniversaryData';

export function MomentsSection() {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="moments" className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-14 max-w-[680px] text-center"
      >
        <span className="mb-2 block text-xs tracking-[0.26em] uppercase text-[#dfc08a]">
          Chapter Five
        </span>
        <h2 className="font-cursive mb-2 text-[clamp(2.45rem,6vw,3.8rem)] leading-[1.16] text-[#f4dfc0]">
          Our Favourite Moments
        </h2>
        <p className="text-[15px] font-light leading-relaxed text-[#d5c6c3] sm:text-base">
          Click each card to open what is written inside my heart about us.
        </p>
        <div className="gold-divider mx-auto mt-5" />
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FAVOURITE_MOMENTS.map((item, idx) => {
          const isOpen = Boolean(revealedIds[item.id]);
          return (
            <motion.div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={() => toggleCard(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(item.id);
                }
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.08 }}
              className={`cursor-pointer rounded-[22px] border p-7 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc08a] ${
                isOpen
                  ? 'border-[#dfc08a]/65 shadow-[0_18px_48px_rgba(0,0,0,0.72),0_0_28px_rgba(223,192,138,0.14)]'
                  : 'border-[#dfc08a]/16 hover:-translate-y-1 hover:border-[#e07a90]/45'
              } ${idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              style={{
                background:
                  'linear-gradient(145deg, rgba(28, 14, 20, 0.82), rgba(13, 7, 10, 0.94))',
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif-editorial text-[1.42rem] leading-[1.3] font-semibold text-[#f4dfc0]">
                  {item.prompt}
                </h3>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#dfc08a]/35 text-[#dfc08a] transition-all duration-300 ${
                    isOpen ? 'rotate-45 bg-[#dfc08a]/15' : ''
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </div>

              {!isOpen && (
                <p className="mt-3 text-xs tracking-[0.14em] uppercase text-[#e07a90]">
                  Click to reveal
                </p>
              )}

              <div
                className={`overflow-hidden text-[15px] leading-[1.75] text-[#d5c6c3] transition-all duration-500 ${
                  isOpen
                    ? 'mt-4 max-h-80 border-t border-[#dfc08a]/15 pt-4 opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                {item.message}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
