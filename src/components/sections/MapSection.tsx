import { motion } from "framer-motion";
import Container from "../ui/Container";

const mapPins = [
  { x: 165, y: 118, label: "Freibad Rettenberg", active: true },
  { x: 295, y: 160, label: "Fischen Pool" },
  { x: 385, y: 95, label: "Immenstadt Pool" },
];

export default function MapSection() {
  return (
    <section id="map" className="mx-4 md:mx-6 mb-12">
      <div className="relative bg-[#0F1B2D] rounded-3xl overflow-hidden">
        {/* Decorative */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-sky-500/5 rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-sky-500/5 rounded-full pointer-events-none" />

        <Container className="py-14 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-[300px] flex-shrink-0"
            >
              <h2 className="font-playfair text-3xl md:text-4xl font-extrabold text-white mb-4">
                Locations of our pools
              </h2>
              <p className="font-dm-sans text-white/55 text-[14px] leading-relaxed mb-8">
                We offer our swimming courses in the following pools
              </p>
              {mapPins.map((pin) => (
                <div key={pin.label} className="flex items-center gap-3 mb-4">
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${pin.active ? "bg-amber-400" : "bg-sky-400"}`} />
                  <p className="font-dm-sans text-sm text-white/70">{pin.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex-1 rounded-2xl overflow-hidden shadow-2xl"
              style={{ minHeight: 280 }}
            >
              <svg viewBox="0 0 600 280" width="100%" height="100%" style={{ background: "#E8EFEB", display: "block" }}>
                {/* Terrain fills */}
                <rect width="600" height="280" fill="#E8EFEB"/>
                {/* Green patches */}
                <ellipse cx="120" cy="80" rx="80" ry="50" fill="#D4E8C8" opacity=".7"/>
                <ellipse cx="450" cy="200" rx="100" ry="60" fill="#D4E8C8" opacity=".7"/>
                <rect x="260" y="60" width="120" height="80" rx="10" fill="#D4E8C8" opacity=".5"/>
                {/* Roads */}
                <path d="M0 140 Q100 110 200 140 Q300 170 400 140 Q500 110 600 140" stroke="#C8C8C8" strokeWidth="8" fill="none"/>
                <path d="M150 0 Q165 140 150 280" stroke="#C8C8C8" strokeWidth="6" fill="none"/>
                <path d="M320 0 L320 280" stroke="#D0D0D0" strokeWidth="4" fill="none"/>
                <path d="M0 210 Q200 190 400 210 L600 200" stroke="#C8C8C8" strokeWidth="5" fill="none"/>
                <path d="M420 0 Q400 140 430 280" stroke="#BCBCBC" strokeWidth="5" fill="none"/>
                {/* River */}
                <path d="M500 0 Q530 100 510 200 Q495 260 510 280" stroke="#1A9BD7" strokeWidth="12" fill="none" opacity=".35" strokeLinecap="round"/>
                {/* Pins */}
                {mapPins.map((pin, i) => (
                  <g key={i} transform={`translate(${pin.x},${pin.y})`}>
                    <circle r="18" fill={pin.active ? "#F5A623" : "#1A9BD7"} opacity=".18"/>
                    <circle r="11" fill={pin.active ? "#F5A623" : "#1A9BD7"}/>
                    <circle r="4" fill="#fff"/>
                  </g>
                ))}
                {/* Callout for active pin */}
                <rect x="130" y="65" width="175" height="50" rx="10" fill="white" filter="drop-shadow(0 3px 8px rgba(0,0,0,.18))"/>
                <text x="145" y="85" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#1A1A2E">Freibad Rettenberg</text>
                <text x="145" y="102" fontFamily="sans-serif" fontSize="10" fill="#888">Bichelweg 6, 87549</text>
                {/* Callout triangle */}
                <polygon points="165,115 175,125 185,115" fill="white"/>
              </svg>
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}
