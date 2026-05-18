"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "PREMIUM WEB DESIGN",
  "LUXURY BRAND SITES",
  "CINEMATIC UI",
  "CREATIVE DEVELOPMENT",
  "BUSINESS WEBSITES",
  "VISUAL STORYTELLING",
  "FRONTEND EXCELLENCE",
];

export function Marquee() {
  return (
    <div className="w-full bg-[#0F0F0F] border-y border-[#1C1C1C] h-[56px] flex items-center overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1035] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 40,
        }}
        whileHover={{ animationPlayState: "paused" }} // Wait, Framer Motion doesn't support animationPlayState directly this way easily without useAnimation, but we can do it via CSS. Let's just use CSS for simpler pause.
        style={{ width: "max-content" }}
      >
        <style jsx>{`
          .marquee-content:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="flex marquee-content">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              {ITEMS.map((item, index) => (
                <div key={`${i}-${index}`} className="flex items-center">
                  <span className="font-inter font-medium text-[11px] tracking-[0.2em] text-[#504C48] uppercase mx-4">
                    {item}
                  </span>
                  <span className="text-accent text-[8px] mx-4">◆</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
