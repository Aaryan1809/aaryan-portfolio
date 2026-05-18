"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  
  const mouseCoords = useRef({ x: 0, y: 0 });
  const dotCoords = useRef({ x: 0, y: 0 });
  const ringCoords = useRef({ x: 0, y: 0 });
  
  const [cursorType, setCursorType] = useState<"default" | "hover" | "text" | "image">("default");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    // Initially show cursor upon mount if inside window
    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.current = { x: e.clientX, y: e.clientY };
      
      const target = e.target as HTMLElement;
      if (!target) return;

      // Determine hover target elements
      const isText = 
        window.getComputedStyle(target).cursor === "text" ||
        target.tagName.toLowerCase() === "p" ||
        target.tagName.toLowerCase() === "h1" ||
        target.tagName.toLowerCase() === "h2" ||
        target.tagName.toLowerCase() === "h3" ||
        target.tagName.toLowerCase() === "li";

      const isClickable = 
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "select" ||
        target.tagName.toLowerCase() === "input" ||
        target.tagName.toLowerCase() === "textarea" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("select") ||
        target.closest("input") ||
        target.closest("textarea");

      if (target.closest(".project-card")) {
        setCursorType("image");
      } else if (isClickable) {
        setCursorType("hover");
      } else if (isText) {
        setCursorType("text");
      } else {
        setCursorType("default");
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    let animationFrameId: number;

    const updatePosition = () => {
      // Hardware accelerated fluid interpolation
      // Dot follows closely
      dotCoords.current.x += (mouseCoords.current.x - dotCoords.current.x) * 0.35;
      dotCoords.current.y += (mouseCoords.current.y - dotCoords.current.y) * 0.35;

      // Ring drags with rich luxury inertial delay
      ringCoords.current.x += (mouseCoords.current.x - ringCoords.current.x) * 0.15;
      ringCoords.current.y += (mouseCoords.current.y - ringCoords.current.y) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotCoords.current.x - 4}px, ${dotCoords.current.y - 4}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringCoords.current.x - 20}px, ${ringCoords.current.y - 20}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(updatePosition);
    };

    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
    return null;
  }

  return (
    <>
      {/* 1. Inner Golden Core Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full bg-accent pointer-events-none z-[9999] transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        } ${
          cursorType === "hover" ? "scale-[0.4] opacity-40 bg-accent" : 
          cursorType === "text" ? "scale-[0.5] bg-accent" :
          cursorType === "image" ? "scale-0 opacity-0" : ""
        }`}
        style={{
          willChange: "transform",
        }}
      />
      
      {/* 2. Outer Luxury Floating Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-10 h-10 border rounded-full pointer-events-none z-[9998] flex items-center justify-center transition-all duration-300 ease-out ${
          isVisible ? "opacity-100" : "opacity-0"
        } ${
          cursorType === "hover"
            ? "w-14 h-14 bg-accent/5 border-accent scale-110 shadow-[0_0_20px_rgba(200,169,110,0.2)]"
            : cursorType === "text"
            ? "w-12 h-12 border-accent/20 bg-accent/2 scale-95"
            : cursorType === "image"
            ? "w-20 h-20 bg-accent text-[#080808] border-accent font-inter font-semibold text-[10px] tracking-[0.2em] uppercase scale-105"
            : "border-accent/30"
        }`}
        style={{
          willChange: "transform",
        }}
      >
        {cursorType === "image" && (
          <span className="font-semibold select-none animate-[pulse_1.5s_infinite]">VIEW →</span>
        )}
      </div>
    </>
  );
}
