import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";

const navLinks = [
  { label: "About Us", href: "#about" },
  { label: "Swimming lessons", href: "#courses" },
  { label: "Baths", href: "#pools" },
  { label: "Adult courses", href: "#courses" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <Container>
        <div className="flex items-center h-[72px] gap-8">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 mr-auto">
            <svg width="42" height="30" viewBox="0 0 42 30" fill="none">
              <path d="M3 22 Q11 10 21 22 Q31 10 39 22" stroke="#1A9BD7" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
              <path d="M3 27 Q11 15 21 27 Q31 15 39 27" stroke="#1A9BD7" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4"/>
              <circle cx="21" cy="8" r="5" fill="#F5A623"/>
            </svg>
            <span className="font-playfair font-bold text-[17px] text-slate-800 hidden sm:block">
              Turku Swimming
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-dm-sans text-[15px] font-medium text-slate-600 hover:text-sky-500 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <Button size="sm" className="hidden md:flex">Contact us</Button>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <Container className="py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-dm-sans text-[15px] font-medium text-slate-600 hover:text-sky-500"
                >
                  {link.label}
                </a>
              ))}
              <Button size="sm" className="self-start">Contact us</Button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
