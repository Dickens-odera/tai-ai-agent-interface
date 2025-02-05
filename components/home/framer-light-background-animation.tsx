"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

export default function LightBackgroundAnimation(){
    const { scrollYProgress } = useScroll();
    const [scrollOffset, setScrollOffset] = useState(0);
    const [screenSize, setScreenSize] = useState({ width: 0, height: 0 });
  
    useEffect(() => {
      const updateSize = () => {
        setScreenSize({ width: window.innerWidth, height: window.innerHeight });
      };
      updateSize();
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }, []);
  
    useEffect(() => {
      return scrollYProgress.onChange((latest) => {
        setScrollOffset(latest * 80); // Increased parallax effect
      });
    }, [scrollYProgress]);
  
    const particles = Array.from({ length: 100 }); // More particles for full coverage

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      {particles.map((_, i) => {
        const size = Math.random() * 25 + 5; // Size between 5px and 30px
        const color = `hsl(${Math.random() * 360}, 80%, 70%)`; // Vibrant random colors
        const left = Math.random() * screenSize.width;
        const top = Math.random() * screenSize.height;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-50 filter blur-2xl"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: `radial-gradient(circle, ${color}, transparent)`,
              left: `${left}px`,
              top: `${top}px`,
            }}
            animate={{
              y: [`${scrollOffset}px`, `${scrollOffset - 40}px`, `${scrollOffset}px`],
              x: ["0%", "8%", "-6%", "0%"],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
};