import { motion } from "framer-motion";
import Container from "../ui/Container";

export default function About() {
  return (
    <section id="about" className="pb-16">
      <Container size="md">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-10 bg-white rounded-3xl p-10 shadow-md"
        >
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-[140px] h-[140px] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0dc05ae54ee0?w=280&q=80"
                  alt="Instructor"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-3 -right-3 bg-sky-500 text-white text-[11px] font-dm-sans font-bold px-3 py-1 rounded-full shadow-md">
                10+ years
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h2 className="font-playfair text-3xl font-extrabold text-slate-800 mb-4">
              About me
            </h2>
            <p className="font-dm-sans text-[14px] text-slate-500 leading-relaxed mb-6 max-w-lg">
              Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries but also the leap into electronic typesetting, remaining essentially unchanged.
            </p>
            {/* Signature */}
            <svg viewBox="0 0 180 50" width="160" height="44">
              <path d="M10 35 Q30 10 50 30 Q65 45 80 20 Q95 5 110 28 Q125 45 145 22 Q158 10 170 30"
                stroke="#1A1A2E" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
