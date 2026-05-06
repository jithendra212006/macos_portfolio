"use client";
import { useRef } from "react";
import { Pacifico } from "next/font/google";
import { motion, useMotionValue, useSpring } from "framer-motion";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

const LETTER_SPACING = 28; // adjust if needed

const Letter = ({ char, index }: { char: string; index: number }) => {
  const ref = useRef<HTMLSpanElement>(null);

  const mouseX = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;

    const distance = e.clientX - (bounds.left + bounds.width / 2);
    mouseX.set(distance);
  };

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{
        display: "inline-block",
        transformOrigin: "center",
      }}
      animate={{
        y: springX.get() * -0.05,
        scale: 1 + Math.min(Math.abs(springX.get()) / 300, 0.08),
      }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 20,
      }}
      whileHover={{
        y: -6,
        scale: 1.1,
      }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
};

const renderText = (text: string, className?: string) => {
  return [...text].map((char, i) => (
    <span key={i} className={className}>
      <Letter char={char} index={i} />
    </span>
  ));
};

const Welcome = () => {
  return (
    <section id="welcome" className="text-center">
      <p>{renderText("Hey, I'm Jithendra! Welcome to my", "text-3xl")}</p>

      <h1 className={`${pacifico.className} text-9xl italic mt-10`}>
        {renderText("portfolio")}
      </h1>

      <div className="small-screen mt-10 opacity-60">
        <p>This Portfolio is designed for desktop/tablet screens only.</p>
      </div>
    </section>
  );
};

export default Welcome;
