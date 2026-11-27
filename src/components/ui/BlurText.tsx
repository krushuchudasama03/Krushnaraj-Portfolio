import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../contexts/ThemeContext";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * React Bits / Codrops inspired staggered word blur-to-sharp reveal.
 * Respects prefers-reduced-motion.
 */
export function BlurText({ text, className = "", delay = 0 }: BlurTextProps) {
  const { reducedMotion } = useTheme();
  const words = text.split(" ");

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: "blur(10px)", y: 14 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.55,
            delay: delay + idx * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block mr-[0.26em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
