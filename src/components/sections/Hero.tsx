import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";

const fishColors = ["#F4A261", "#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6B9D"];

function SwimmerIllustration() {
  return (
    <div className="relative w-[320px] h-[320px] flex-shrink-0">
      {/* Glow bubble */}
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-10 rounded-full bg-white/10 backdrop-blur-sm"
      />
      <svg viewBox="0 0 240 240" className="absolute inset-0 w-full h-full drop-shadow-2xl">
        {/* Water shimmer */}
        <motion.path
          d="M20 170 Q60 155 100 170 Q140 185 180 170 Q210 158 230 170"
          stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" strokeLinecap="round"
          animate={{ d: ["M20 170 Q60 155 100 170 Q140 185 180 170 Q210 158 230 170",
                         "M20 170 Q60 185 100 170 Q140 155 180 170 Q210 182 230 170",
                         "M20 170 Q60 155 100 170 Q140 185 180 170 Q210 158 230 170"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M20 185 Q60 170 100 185 Q140 200 180 185"
          stroke="rgba(255,255,255,0.25)" strokeWidth="2" fill="none" strokeLinecap="round"
          animate={{ d: ["M20 185 Q60 170 100 185 Q140 200 180 185",
                         "M20 185 Q60 200 100 185 Q140 170 180 185",
                         "M20 185 Q60 170 100 185 Q140 200 180 185"] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        />
        {/* Legs */}
        <path d="M115 165 Q108 188 96 198" stroke="#F4A261" strokeWidth="9" strokeLinecap="round" fill="none"/>
        <path d="M125 167 Q134 190 146 200" stroke="#F4A261" strokeWidth="9" strokeLinecap="round" fill="none"/>
        {/* Body */}
        <ellipse cx="120" cy="135" rx="20" ry="34" fill="#F4A261" transform="rotate(-15,120,135)"/>
        {/* Swimsuit */}
        <path d="M105 130 Q120 115 135 130 L130 155 Q120 162 110 155Z" fill="#E63946"/>
        {/* Arms */}
        <path d="M138 122 Q168 106 182 112" stroke="#F4A261" strokeWidth="9" strokeLinecap="round" fill="none"/>
        <path d="M102 138 Q68 155 50 148" stroke="#F4A261" strokeWidth="9" strokeLinecap="round" fill="none"/>
        {/* Head */}
        <circle cx="138" cy="96" r="20" fill="#E08C5A"/>
        {/* Hair */}
        <ellipse cx="135" cy="82" rx="18" ry="11" fill="#5D3A1A"/>
        <path d="M120 92 Q112 68 125 58 Q138 50 145 64" fill="#5D3A1A"/>
        {/* Fish */}
        {fishColors.map((c, i) => {
          const positions = [{x:55,y:108},{x:185,y:128},{x:48,y:155},{x:192,y:92},{x:35,y:130},{x:205,y:155}];
          const p = positions[i];
          return (
            <motion.g key={i} transform={`translate(${p.x},${p.y})`}
              animate={{ x: [0, i%2===0?8:-8, 0], y: [0, i%2===0?-5:5, 0] }}
              transition={{ duration: 2+i*0.4, repeat: Infinity, ease: "easeInOut", delay: i*0.3 }}>
              <ellipse rx="10" ry="5" fill={c}/>
              <path d="M-10,0 L-17,-5 L-17,5 Z" fill={c}/>
              <circle cx="7" cy="-1" r="1.5" fill="rgba(0,0,0,0.3)"/>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="mx-4 md:mx-6 mb-12">
      <div className="relative bg-gradient-to-br from-sky-500 via-sky-600 to-blue-700 rounded-3xl overflow-hidden min-h-[420px]">
        {/* Decorative blobs */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/5 rounded-full" />
        <div className="absolute bottom-0 right-40 w-40 h-40 bg-white/5 rounded-full" />
        <div className="absolute top-1/2 -left-10 w-32 h-32 bg-white/5 rounded-full" />

        <Container className="relative z-10 flex flex-col md:flex-row items-center gap-10 py-14">
          {/* Text */}
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-dm-sans text-amber-300 font-bold text-[13px] uppercase tracking-widest mb-4"
            >
              Welcome to the Turku Swimming School
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-playfair text-white font-extrabold leading-[1.15] text-4xl md:text-5xl mb-6 max-w-[480px]"
            >
              Our courses are aimed at children, teenagers and adults.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-dm-sans text-white/75 text-[15px] leading-relaxed max-w-[400px] mb-10"
            >
              The Turku Swimming School has been offering comprehensive swimming training for all age groups for over a decade.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Button size="lg" icon={<ArrowRight size={18} />}>
                Online booking
              </Button>
            </motion.div>
          </div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <SwimmerIllustration />
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
