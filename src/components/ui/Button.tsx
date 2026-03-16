import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  icon?: ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  type = "button",
  icon,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl font-dm-sans transition-all duration-200 cursor-pointer select-none";

  const variants = {
    primary: "bg-amber-400 text-white shadow-lg shadow-amber-400/30 hover:bg-amber-500 hover:shadow-amber-400/50",
    outline: "border-2 border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white",
    ghost: "bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 border border-white/20",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {icon && <span>{icon}</span>}
    </motion.button>
  );
}
