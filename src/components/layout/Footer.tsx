import Container from "../ui/Container";

const footerLinks = {
  Navigation: ["About Us", "Swimming Lessons", "Baths", "Adult Courses"],
  Support: ["Contact", "FAQ", "Online Booking", "Certificates"],
  Contact: ["info@turku-swim.fi", "+358 2 123 4567", "Turku, Finland"],
};

export default function Footer() {
  return (
    <footer className="bg-[#0F1B2D] text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="38" height="26" viewBox="0 0 42 30" fill="none">
                <path d="M3 22 Q11 10 21 22 Q31 10 39 22" stroke="#1A9BD7" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                <path d="M3 27 Q11 15 21 27 Q31 15 39 27" stroke="#1A9BD7" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4"/>
                <circle cx="21" cy="8" r="5" fill="#F5A623"/>
              </svg>
              <span className="font-playfair font-bold text-[16px]">Turku Swimming School</span>
            </div>
            <p className="font-dm-sans text-sm text-white/50 leading-relaxed max-w-[220px]">
              Comprehensive swimming training for all age groups for over a decade.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <p className="font-dm-sans font-bold text-[13px] uppercase tracking-widest text-sky-400 mb-5">
                {title}
              </p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="font-dm-sans text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-dm-sans text-sm text-white/35">
            © {new Date().getFullYear()} Turku Swimming School. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="font-dm-sans text-sm text-white/35 hover:text-white/70 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
