import { motion } from 'motion/react';
import {
  Ear,
  Handshake,
  Heart,
  MessageCircleHeart,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { PROMISES_LIST } from '../data/anniversaryData';

const PROMISE_ICONS = [
  MessageCircleHeart,
  Handshake,
  Ear,
  Sparkles,
  Sprout,
  Heart,
];

export function PromisesSection() {
  return (
    <section id="promises" className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-14 max-w-[680px] text-center"
      >
        <span className="mb-2 block text-xs tracking-[0.26em] uppercase text-[#dfc08a]">
          Chapter Six
        </span>
        <h2 className="font-serif-editorial mb-2 text-[clamp(2rem,4.8vw,3.1rem)] font-medium leading-[1.2] text-[#f9f3f0] [text-wrap:balance]">
          Things I Promise to Keep Working On.
        </h2>
        <p className="text-[15px] font-light leading-relaxed text-[#d5c6c3] sm:text-base">
          Loving you well means never stopping my effort to become a better partner for you.
        </p>
        <div className="gold-divider mx-auto mt-5" />
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROMISES_LIST.map((promise, idx) => {
          const IconComponent = PROMISE_ICONS[idx % PROMISE_ICONS.length];
          return (
            <motion.div
              key={promise.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.07 }}
              className="flex items-start gap-4 rounded-2xl border border-[#dfc08a]/15 bg-[#130a0e]/78 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#dfc08a]/40"
            >
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#dfc08a]/30 bg-gradient-to-br from-[#6e142a]/50 to-[#dfc08a]/15 text-[#f4dfc0]"
              >
                <IconComponent className="h-5 w-5" />
              </div>

              <div>
                <h3 className="font-serif-editorial mb-1.5 text-[1.35rem] font-semibold text-[#f4dfc0]">
                  {promise.title}
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-[#d5c6c3]">
                  {promise.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
