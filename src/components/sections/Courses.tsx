import { motion } from "framer-motion";
import { courses } from "../../data/courses";
import Card from "../ui/Card";
import Container from "../ui/Container";

const icons: Record<string, JSX.Element> = {
  "swimmer-baby": (
    <svg viewBox="0 0 40 40" width="32" height="32">
      <circle cx="20" cy="12" r="7" fill="#1A9BD7"/>
      <path d="M8 28 Q14 20 20 28 Q26 20 32 28" stroke="#1A9BD7" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M6 34 Q13 26 20 34 Q27 26 34 34" stroke="#1A9BD7" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".5"/>
    </svg>
  ),
  "swimmer-advanced": (
    <svg viewBox="0 0 40 40" width="32" height="32">
      <rect x="5" y="17" width="30" height="6" rx="3" fill="#1A9BD7"/>
      <circle cx="20" cy="12" r="5" fill="#1A9BD7"/>
      <rect x="8" y="26" width="24" height="4" rx="2" fill="#F5A623" opacity=".7"/>
    </svg>
  ),
  "swimmer-beginner": (
    <svg viewBox="0 0 40 40" width="32" height="32">
      <circle cx="20" cy="14" r="8" fill="none" stroke="#1A9BD7" strokeWidth="2.5"/>
      <path d="M20 22 L20 32" stroke="#1A9BD7" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M12 27 L20 30 L28 27" stroke="#1A9BD7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

export default function Courses() {
  return (
    <section id="courses" className="pb-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <Card key={course.id} delay={i * 0.1} className="p-7 cursor-pointer group">
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center mb-5 group-hover:bg-sky-100 transition-colors duration-300">
                {icons[course.icon]}
              </div>
              {/* Badge */}
              <span className="inline-block text-xs font-dm-sans font-semibold text-sky-600 bg-sky-50 px-3 py-1 rounded-full mb-4">
                {course.ageGroup} · {course.duration}
              </span>
              <h3 className="font-playfair text-[17px] font-bold text-slate-800 mb-3 leading-snug">
                {course.title}
              </h3>
              <p className="font-dm-sans text-[14px] text-slate-500 leading-relaxed">
                {course.description}
              </p>
              <div className="mt-5 flex items-center gap-1 text-sky-500 font-dm-sans font-semibold text-sm group-hover:gap-2 transition-all duration-200">
                Learn more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
