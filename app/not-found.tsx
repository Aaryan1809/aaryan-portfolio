import Link from "next/link";
import { CinematicReveal } from "@/components/CinematicReveal";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
      <CinematicReveal>
        <div className="text-accent text-xs font-inter uppercase tracking-[0.2em] font-medium mb-6">
          404 — NOT FOUND
        </div>
        <h1 className="font-playfair text-[56px] md:text-[88px] leading-[1.1] text-primary mb-6">
          Nothing here.
        </h1>
        <p className="font-inter font-light text-[#888888] text-base md:text-lg max-w-[480px] mb-12">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-accent font-inter font-medium hover:text-[#D4B483] transition-colors"
        >
          <span>←</span> Back to Home
        </Link>
      </CinematicReveal>
    </div>
  );
}
