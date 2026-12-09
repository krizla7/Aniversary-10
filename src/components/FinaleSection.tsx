import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { triggerHeartBurst } from './AmbientCanvas';

export function FinaleSection() {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
    setRevealed((prev) => !prev);
  };

  return (
    <section
      id="finale"
      className="mx-auto max-w-[1140px] px-5 pt-16 pb-24 text-center sm:px-8 sm:pt-24 sm:pb-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[840px] overflow-hidden rounded-[30px] border border-[#dfc08a]/30 px-6 py-12 shadow-[0_35px_95px_rgba(0,0,0,0.88)] sm:px-14 sm:py-16"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(185, 45, 77, 0.24), transparent 60%), radial-gradient(circle at 50% 100%, rgba(223, 192, 138, 0.12), transparent 55%), rgba(16, 9, 13, 0.88)',
        }}
      >
        <div className="mb-5 inline-flex items-center justify-center">
          <Heart className="animate-heartbeat h-10 w-10 fill-[#e07a90] text-[#e07a90] drop-shadow-[0_0_20px_rgba(224,122,144,0.65)]" />
        </div>

        <h2 className="font-serif-editorial mx-auto mb-5 max-w-[680px] text-[clamp(2rem,5vw,3.35rem)] leading-[1.2] font-semibold text-[#f4dfc0] [text-wrap:balance]">
          10 Months Down, A Lifetime of Memories to Go.
        </h2>

        <p className="mx-auto mb-7 max-w-[620px] text-[clamp(1rem,2.2vw,1.15rem)] leading-[1.8] text-[#d5c6c3]">
          Thank you for being part of my life, Precious. Here&apos;s to everything we&apos;ve been
          and everything we&apos;re still becoming.
        </p>

        <div className="font-cursive mb-9 text-[clamp(1.95rem,4.5vw,2.6rem)] leading-[1.35] text-[#e07a90]">
          Forever grateful for you.
          <br />
          Love, Chris ❤️
        </div>

        <button
          type="button"
          onClick={handleReveal}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-br from-[#dfc08a] to-[#c89f5d] px-9 py-3.5 text-[15px] font-semibold tracking-[0.03em] text-[#160a0e] shadow-[0_12px_35px_rgba(223,192,138,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_18px_45px_rgba(223,192,138,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4dfc0]"
        >
          <span>{revealed ? 'Happy 10 Months, Precious ❤️' : 'One More Thing...'}</span>
        </button>

        <div
          className={`overflow-hidden transition-all duration-700 ${
            revealed ? 'mt-9 max-h-72 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="font-serif-editorial rounded-2xl border border-[#e07a90]/40 bg-[#6e142a]/25 px-6 py-7 text-[clamp(1.22rem,2.8vw,1.58rem)] leading-[1.6] italic text-[#f4dfc0] shadow-[inset_0_0_30px_rgba(224,122,144,0.12)]">
            “If I had to choose all over again, I&apos;d still want to create these memories with
            you. Happy Anniversary, my love. ❤️”
          </div>
        </div>
      </motion.div>
    </section>
  );
}
