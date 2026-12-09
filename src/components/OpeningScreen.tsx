import { motion } from 'motion/react';
import { triggerHeartBurst } from './AmbientCanvas';

interface OpeningScreenProps {
  isOpen: boolean;
  onEnter: () => void;
}

export function OpeningScreen({ isOpen, onEnter }: OpeningScreenProps) {
  const handleStart = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
    onEnter();
  };

  return (
    <motion.section
      aria-label="Anniversary Introduction"
      initial={{ opacity: 1 }}
      animate={{
        opacity: isOpen ? 0 : 1,
        scale: isOpen ? 1.05 : 1,
      }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-[1000] flex min-h-[100dvh] items-center justify-center px-5 py-8 ${
        isOpen ? 'pointer-events-none invisible' : 'visible'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 40%, rgba(110, 20, 42, 0.38) 0%, rgba(12, 6, 9, 0.96) 65%, #060406 100%)',
      }}
    >
      <div className="relative z-[3] w-full max-w-[700px] rounded-[28px] border border-[#dfc08a]/20 bg-[#120a0e]/70 px-6 py-12 text-center shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:px-12 sm:py-16">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mb-6 text-xs tracking-[0.24em] uppercase text-[#dfc08a]"
        >
          Chris &amp; Precious <span aria-hidden="true">·</span> 10 Months
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-cursive mb-4 text-[clamp(2.55rem,7.2vw,4.5rem)] leading-[1.18] font-normal text-[#f4dfc0] drop-shadow-[0_4px_30px_rgba(223,192,138,0.25)]"
        >
          To My Favourite Person ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-editorial mb-8 text-[clamp(1.5rem,4.2vw,2.45rem)] font-medium tracking-[0.02em] text-[#f9f3f0]"
        >
          Happy <span className="italic text-[#e07a90]">10 Months</span>, Precious.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.85, delay: 1.55 }}
          className="gold-divider mx-auto mb-9"
        />

        <motion.button
          type="button"
          onClick={handleStart}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#f4dfc0]/40 bg-gradient-to-br from-[#6e142a] via-[#b92d4d] to-[#9e2241] px-9 py-3.5 text-base font-medium tracking-[0.03em] text-white shadow-[0_14px_38px_rgba(185,45,77,0.45)] transition-shadow duration-300 hover:shadow-[0_18px_48px_rgba(185,45,77,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc08a]"
        >
          <span>Open Your Surprise ❤️</span>
        </motion.button>
      </div>
    </motion.section>
  );
}
