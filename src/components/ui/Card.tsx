import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export default function Card({ children, className = "", hover = true, delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -6, boxShadow: "0 20px 50px rgba(0,0,0,0.12)" } : {}}
      className={`bg-white rounded-2xl shadow-md transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
