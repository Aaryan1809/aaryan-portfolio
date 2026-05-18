"use client";

import Link from "next/link";
import { CinematicReveal } from "@/components/CinematicReveal";

export default function CatalpaMaintenance() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-background px-6 relative overflow-hidden">
      {/* Absolute Decorative Accent */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-accent/3 blur-[120px] pointer-events-none z-0" />
      
      {/* Background Monogram */}
      <div className="absolute bottom-[10%] right-[5%] font-cormorant text-[200px] md:text-[300px] leading-none text-[#0F0F0F] select-none pointer-events-none z-0">
        CR
      </div>

      <div className="relative z-10 text-center max-w-[640px] flex flex-col items-center">
        <CinematicReveal>
          <div className="text-accent text-[11px] font-inter uppercase tracking-[0.25em] font-medium mb-8 flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-accent/40" />
            CATALPA REALTY
            <span className="w-8 h-[1px] bg-accent/40" />
          </div>
        </CinematicReveal>

        <CinematicReveal delay={0.15}>
          <h1 className="font-cormorant text-[48px] md:text-[72px] leading-[1.1] text-primary mb-6 tracking-[-0.02em]">
            Structural Tuning <br />
            <span className="text-accent font-light italic">In Progress</span>
          </h1>
        </CinematicReveal>

        <CinematicReveal delay={0.3}>
          <p className="font-inter font-light text-secondary text-[16px] md:text-[18px] leading-[1.7] max-w-[500px] mb-12">
            This premium real estate platform is currently in private staging and undergoing final cosmetic optimization. Elite property listings will be online shortly.
          </p>
        </CinematicReveal>

        <CinematicReveal delay={0.45}>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link 
              href="/work" 
              className="h-[52px] px-8 flex items-center justify-center font-inter font-semibold text-[11px] tracking-[0.2em] uppercase bg-accent text-[#080808] hover:bg-accent-light transition-all rounded-[2px] w-full sm:w-auto"
            >
              Back to Portfolio
            </Link>
            
            <a 
              href="mailto:heyaaryanbuilds@gmail.com?subject=Catalpa Realty Showcase Request"
              className="h-[52px] px-8 flex items-center justify-center font-inter font-semibold text-[11px] tracking-[0.2em] uppercase bg-transparent border border-accent/20 text-accent hover:border-accent hover:bg-accent/5 transition-all rounded-[2px] w-full sm:w-auto"
            >
              Request Preview Brochure
            </a>
          </div>
        </CinematicReveal>
      </div>
    </div>
  );
}
