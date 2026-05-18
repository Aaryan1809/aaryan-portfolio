"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CinematicReveal } from "@/components/CinematicReveal";

export default function AboutPage() {
  // Dynamic SEO Meta Title
  useEffect(() => {
    document.title = "About | Aaryan Soni — Premium Web Designer";
  }, []);

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 md:pb-[160px] bg-background">
      {/* Section 1: Hero */}
      <section className="container mx-auto px-6 md:px-12 max-w-[1440px] mb-20 md:mb-[120px]">
        <CinematicReveal>
          <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-8 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-accent/50" />
            ABOUT
          </div>
          <h1 className="font-cormorant text-[56px] md:text-[80px] leading-[1.05] text-primary tracking-[-0.02em]">
            The person <br /> behind the work.
          </h1>
        </CinematicReveal>
      </section>

      {/* Section 2: Main Centered Editorial About */}
      <section className="container mx-auto px-6 md:px-12 max-w-[1440px]">
        <div className="w-full max-w-[800px] mx-auto flex flex-col items-center text-center">
          <CinematicReveal>
            <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-8 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-accent/50" />
              WHO I AM
              <span className="w-8 h-[1px] bg-accent/50" />
            </div>
            <h2 className="font-cormorant italic text-[28px] md:text-[38px] leading-[1.4] text-primary mb-12 max-w-[700px] mx-auto">
              &quot;I build premium websites for businesses that understand presentation is everything.&quot;
            </h2>
          </CinematicReveal>
          
          <CinematicReveal delay={0.2}>
            <div className="flex flex-col gap-6 font-inter font-light text-[#8A8480] text-[17px] md:text-[18px] leading-[1.8] max-w-[640px] mx-auto">
              <p>
                Based in India. Working globally. I specialize in premium frontend websites for service businesses and creative professionals — brands that need to look as good as they are.
              </p>
              <p>
                My work sits at the intersection of visual branding, business strategy, and modern web development. I don&apos;t build generic websites. I build digital presences that change how businesses are perceived.
              </p>
              <p>
                Currently pursuing a degree in Computer Applications while building a client portfolio across multiple industries and countries.
              </p>
            </div>
          </CinematicReveal>
          
          <CinematicReveal delay={0.3}>
            <div className="w-full max-w-[640px] h-[1px] bg-[#1E1E1E] my-12 mx-auto" />
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 w-full max-w-[640px] mx-auto">
              <div className="flex flex-col items-center sm:items-start gap-2">
                <span className="font-inter text-[14px] text-tertiary">Currently available for new projects.</span>
                <Link href="/contact" className="text-accent hover:text-accent-light font-inter font-medium text-[14px] transition-colors flex items-center gap-2">
                  Start a Conversation <span>→</span>
                </Link>
              </div>
              <div className="font-inter text-[14px] text-tertiary flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Responding within 24 hours.
              </div>
            </div>
          </CinematicReveal>
        </div>
      </section>

      {/* Section 3: Capabilities */}
      <section className="mt-[120px] md:mt-[160px] py-[100px] md:py-[140px] bg-[#0F0F0F] border-y border-[#1A1A1A]">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          <CinematicReveal>
            <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-8 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent/50" />
              CAPABILITIES
            </div>
            <h2 className="font-cormorant text-[42px] md:text-[56px] leading-[1.05] text-primary mb-16">
              What I bring <br /> to your project.
            </h2>
          </CinematicReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-12 lg:gap-x-16 border-t border-[#1C1C1C] pt-16">
            {[
              { title: "Premium Frontend Development", desc: "Fast, modern, built to last." },
              { title: "Luxury UI/UX Design", desc: "Interfaces that earn trust before a word is read." },
              { title: "Brand-Aligned Visual Systems", desc: "Every element speaks the same visual language." },
              { title: "Responsive Mobile-First Build", desc: "Identical premium experience on every screen size." },
              { title: "Performance Optimization", desc: "Sites that load fast and rank where clients find you." },
              { title: "Business-Focused Copywriting", desc: "Words that convert visitors into enquiries." },
            ].map((item, i) => (
              <CinematicReveal key={i} delay={0.1 + (i % 3) * 0.1}>
                <div className="font-inter text-accent text-[11px] font-medium mb-4">0{i + 1}</div>
                <h3 className="font-inter text-[17px] text-primary font-medium mb-3">{item.title}</h3>
                <p className="font-inter font-light text-secondary text-[15px]">{item.desc}</p>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Clean Availability Row */}
      <section className="py-[60px] bg-[#080808]">
        <div className="container mx-auto px-6 flex flex-col items-center">
          <CinematicReveal>
            <div className="flex items-center justify-center gap-3 font-inter font-light text-[16px] text-[#8A8480] tracking-wide">
              <span className="text-accent text-[12px]">●</span>
              <span>Currently available for new projects globally.</span>
            </div>
          </CinematicReveal>
        </div>
      </section>
    </div>
  );
}
