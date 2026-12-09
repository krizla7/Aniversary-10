import { motion } from 'motion/react';

export function HeroSection() {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1140px] px-5 pt-28 pb-14 text-center sm:px-8 sm:pt-36 sm:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-4 text-xs tracking-[0.26em] uppercase text-[#e07a90]">
          Celebrating Ten Months Together
        </p>

        <h1 className="font-cursive mx-auto mb-4 bg-gradient-to-br from-[#f4dfc0] via-[#dfc08a] to-[#e07a90] bg-clip-text text-[clamp(3.15rem,9vw,5.6rem)] leading-[1.14] text-transparent">
          Chris &amp; Precious
        </h1>

        <p className="font-serif-editorial mx-auto mb-10 max-w-[660px] text-[clamp(1.2rem,2.8vw,1.55rem)] leading-[1.6] italic text-[#d5c6c3] [text-wrap:balance]">
          “Ten months of choosing each other, learning how to love more deeply, and building
          something worth every single step.”
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto grid max-w-[680px] grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <div className="rounded-2xl border border-[#dfc08a]/15 bg-[#140b0f]/70 px-4 py-5">
          <div className="font-serif-editorial text-3xl font-semibold text-[#f4dfc0] tabular-nums sm:text-4xl">
            10
          </div>
          <div className="mt-1.5 text-xs tracking-[0.12em] uppercase text-[#9e8a89]">
            Months Together
          </div>
        </div>

        <div className="rounded-2xl border border-[#dfc08a]/15 bg-[#140b0f]/70 px-4 py-5">
          <div className="font-serif-editorial text-3xl font-semibold text-[#f4dfc0] sm:text-4xl">
            ∞
          </div>
          <div className="mt-1.5 text-xs tracking-[0.12em] uppercase text-[#9e8a89]">
            Memories Made
          </div>
        </div>

        <div className="rounded-2xl border border-[#dfc08a]/15 bg-[#140b0f]/70 px-4 py-5">
          <div className="font-serif-editorial text-3xl font-semibold text-[#f4dfc0] tabular-nums sm:text-4xl">
            1
          </div>
          <div className="mt-1.5 text-xs tracking-[0.12em] uppercase text-[#9e8a89]">
            Precious Heart
          </div>
        </div>
      </motion.div>
    </section>
  );
}
