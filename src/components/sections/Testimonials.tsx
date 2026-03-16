import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../../data/testimonials";
import Container from "../ui/Container";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export default function Testimonials() {
  const [startIdx, setStartIdx] = useState(0);
  const count = testimonials.length;

  const prev = () => setStartIdx((i) => (i - 1 + count) % count);
  const next = () => setStartIdx((i) => (i + 1) % count);

  const visible = [0, 1, 2].map((offset) => testimonials[(startIdx + offset) % count]);

  return (
    <section id="testimonials" className="mx-4 md:mx-6 mb-12">
      <div className="bg-gradient-to-br from-sky-500 to-blue-700 rounded-3xl overflow-hidden px-8 md:px-14 py-14">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-10">
          <div>
            <h2 className="font-playfair text-3xl md:text-4xl font-extrabold text-white mb-2">
              Customer testimonials
            </h2>
            <p className="font-dm-sans text-white/65 text-[13px] leading-relaxed">
              Hundreds of swimming students have successfully completed our modules.<br/>
              These are their thoughts:
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-white hover:bg-amber-500 transition-colors shadow-lg shadow-amber-400/30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((t, i) => (
            <motion.div
              key={`${t.id}-${startIdx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              className="bg-white rounded-2xl p-5 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <GoogleLogo />
                <Stars count={t.rating} />
              </div>
              <p className="font-dm-sans text-[13px] text-slate-500 leading-relaxed flex-1 mb-4">
                {t.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-sky-500 flex items-center justify-center text-white font-dm-sans font-bold text-[13px]">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-dm-sans font-bold text-[13px] text-slate-800">{t.name}</p>
                  <p className="font-dm-sans text-[11px] text-slate-400">{t.timeAgo}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
