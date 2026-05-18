"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CinematicReveal } from "@/components/CinematicReveal";

const PROJECTS = {
  "elite-drive": {
    name: "Car Rentals",
    num: "01 / 04",
    year: "2024",
    category: "AUTOMOTIVE / LUXURY",
    clientType: "Premium Car Rental Business",
    brief: "I built a premium web presence for a Gujarat-based executive car rental service. The project required multi-page architecture, a cinematic dark luxury aesthetic, WhatsApp booking integration, and a fleet showcase system designed to attract high-value corporate clients.",
    industry: "Automotive",
    deliverable: "Full Website + Booking System",
    outcome: "Cinematic premium presence with multi-page architecture",
    image: "/projects/car-rentals/1.png",
    showcaseImage: "/projects/car-rentals/2.png",
    desktopImage: "/projects/car-rentals/1.png",
    tabletImage: "/projects/car-rentals/3.png",
    mobileImage: "/projects/car-rentals/4.png",
    url: "https://aaryancarrentals.vercel.app/",
    next: "noir-cafe",
    nextName: "Noir Cafe",
    challengeTitle: "THE BRIEF",
    challengeText: "The business needed a digital presence that matched the premium quality of its service. The goal was clear: build a website that makes luxury car rental feel like the only logical choice for corporate and high-value personal clients.",
    features: [
      { title: "Multi-Page Architecture", desc: "Full site with dedicated pages for fleet, services, gallery, contact, and service subcategories." },
      { title: "Premium Visual Identity", desc: "Dark luxury atmosphere with cinematic typography, premium imagery, and automotive-grade visual pacing." },
      { title: "Conversion-Focused Structure", desc: "Booking form, WhatsApp CTA, trust signals, testimonials, and client logo ticker — all optimized for lead generation." }
    ]
  },
  "noir-cafe": {
    name: "Noir Cafe",
    num: "02 / 04",
    year: "2024",
    category: "HOSPITALITY / BRANDING",
    clientType: "Local Cafe Business",
    brief: "I crafted a complete digital brand experience for Noir & Brew, translating their physical cozy cafe vibes into a cohesive, high-end digital language that feels warm and premium.",
    industry: "Hospitality",
    deliverable: "Full Brand Website",
    outcome: "Warm premium digital presence",
    image: "/projects/cafe/1.png",
    showcaseImage: "/projects/cafe/2.png",
    desktopImage: "/projects/cafe/5.png",
    tabletImage: "/projects/cafe/3.png",
    mobileImage: "/projects/cafe/4.png",
    url: "https://noircafe-opal.vercel.app/",
    next: "visual-identity",
    nextName: "Visual Identity",
    challengeTitle: "THE CHALLENGE",
    challengeText: "The challenge was to capture the tactile and visual warmth of an artisan cafe on a digital screen. By utilizing rich typography, grainy glassmorphism overlays, and smooth transitions, I designed an interface that makes online visitors feel like they're sitting in the cafe itself.",
    features: [
      { title: "Brand Identity Design", desc: "I translated their physical cafe experience into a cohesive digital brand language that feels grounded and premium." },
      { title: "Menu + Visual Showcase", desc: "A highly visual, cinematic presentation of their offerings, prioritizing high-resolution imagery and elegant typography." },
      { title: "Mobile-First Experience", desc: "Optimized for on-the-go viewing, allowing customers to easily find locations, view menus, and make reservations." }
    ]
  },
  "visual-identity": {
    name: "Visual Identity",
    num: "03 / 04",
    year: "2024",
    category: "CREATIVE / PORTFOLIO",
    clientType: "Graphic Designer",
    brief: "I developed a minimalist, high-fashion inspired portfolio website for a leading visual artist. The interface remains subtle and clean, letting the client's creative work take absolute center stage.",
    industry: "Creative Services",
    deliverable: "Personal Portfolio",
    outcome: "Creative brand presence",
    image: "/projects/graphic/1.png",
    showcaseImage: "/projects/graphic/2.png",
    desktopImage: "/projects/graphic/4.png",
    tabletImage: "/projects/graphic/3.png",
    mobileImage: "/projects/graphic/6.png",
    url: "https://graphicdesignerdev.netlify.app/",
    next: "catalpa-realty",
    nextName: "Catalpa Realty",
    challengeTitle: "THE CHALLENGE",
    challengeText: "A visual artist's portfolio needs to speak through its layout. The challenge was to balance rich aesthetic choices with raw structural minimalism, ensuring the site feels high-fashion while offering flawless performance.",
    features: [
      { title: "Personal Branding", desc: "Developed a stark, ultra-minimalist visual identity that frames the designer's work rather than competing with it." },
      { title: "Work Showcase System", desc: "A robust CMS-driven gallery that handles various media types with seamless, cinematic transitions between case studies." },
      { title: "Visual Storytelling", desc: "Implemented smooth scroll pacing and staggered reveals to make the act of viewing the portfolio a curated experience." }
    ]
  },
  "catalpa-realty": {
    name: "Catalpa Realty",
    num: "04 / 04",
    year: "2024",
    category: "REAL ESTATE / LUXURY",
    clientType: "Premium Real Estate Brokerage",
    brief: "I designed and built a luxury real estate portal for Catalpa Realty. The system integrates high-resolution immersive galleries, clean visual filters, and premium property showcase cards designed to appeal to high-net-worth investors.",
    industry: "Real Estate",
    deliverable: "WordPress Engine + Luxury Front",
    outcome: "Cinematic real estate portal with advanced property search dynamics",
    image: "/projects/real-estate/1.png",
    showcaseImage: "/projects/real-estate/2.png",
    desktopImage: "/projects/real-estate/1.png",
    tabletImage: "/projects/real-estate/3.png",
    mobileImage: "/projects/real-estate/4.png",
    url: "/work/catalpa-realty/maintenance",
    next: "elite-drive",
    nextName: "Car Rentals",
    challengeTitle: "THE CHALLENGE",
    challengeText: "High-end real estate listings demand an immersive and expensive digital look. The objective was to design a clean, responsive layout that handles large image galleries efficiently while projecting premium brand values at first glance.",
    features: [
      { title: "WordPress Listing Engine", desc: "Fully integrated custom visual property filters with lightning-fast query sorting." },
      { title: "Luxury Branding Aesthetics", desc: "A gorgeous, stark black aesthetic with custom cards tailored to match elite property values." },
      { title: "Lead Funneling Architecture", desc: "Integrated booking viewings calendars, direct WhatsApp inquiry buttons, and premium property brochure downloads." }
    ]
  }
};

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
  const project = PROJECTS[params.slug as keyof typeof PROJECTS] || PROJECTS["elite-drive"];
  
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // Dynamic SEO Title
  useEffect(() => {
    document.title = `${project.name} | Aaryan Soni`;
  }, [project.name]);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-background">
      {/* Section 1: Hero */}
      <section ref={heroRef} className="relative w-full h-[100vh] min-h-[600px] overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-center opacity-70 mix-blend-luminosity"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-[#080808]/20" />
        
        <div className="absolute bottom-0 left-0 w-full pb-16">
          <div className="container mx-auto px-6 md:px-12 max-w-[1440px] flex flex-col md:flex-row md:items-end justify-between gap-8">
            <CinematicReveal delay={0.1}>
              <div className="flex items-center gap-3 mb-6">
                <span className="font-inter text-[11px] text-accent">{project.num}</span>
                <span className="w-4 h-[1px] bg-border-subtle" />
                <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em]">{project.category}</span>
              </div>
              <h1 className="font-cormorant text-[64px] md:text-[88px] leading-[1.05] text-primary mb-4 tracking-[-0.02em]">
                {project.name}
              </h1>
              <div className="font-inter font-light text-[14px] text-secondary">
                {project.year}
              </div>
            </CinematicReveal>

            <CinematicReveal delay={0.3}>
              <button 
                onClick={(e) => { e.preventDefault(); window.open(project.url, '_blank'); }}
                className="inline-flex border border-accent hover:bg-accent hover:text-[#080808] text-accent px-[32px] py-[16px] font-inter text-[12px] tracking-[0.1em] uppercase transition-colors"
              >
                Visit Live Site ↗
              </button>
            </CinematicReveal>
          </div>
        </div>
      </section>

      {/* Section 2: Overview */}
      <section className="py-[80px] bg-background border-b border-[#1A1A1A]">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          {/* Meta Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-[#1A1A1A] pb-20 mb-20">
            <CinematicReveal delay={0.1}>
              <div className="text-[#504C48] text-[11px] font-inter uppercase tracking-[0.2em] mb-3">Client Type</div>
              <div className="font-inter font-light text-primary text-[16px]">{project.clientType}</div>
            </CinematicReveal>
            
            <CinematicReveal delay={0.2}>
              <div className="text-[#504C48] text-[11px] font-inter uppercase tracking-[0.2em] mb-3">Deliverable</div>
              <div className="font-inter font-light text-primary text-[16px]">{project.deliverable}</div>
            </CinematicReveal>
            
            <CinematicReveal delay={0.3}>
              <div className="text-[#504C48] text-[11px] font-inter uppercase tracking-[0.2em] mb-3">Outcome</div>
              <div className="font-inter font-light text-primary text-[16px]">{project.outcome}</div>
            </CinematicReveal>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="w-full lg:w-[45%]">
              <CinematicReveal>
                <p className="font-inter font-light text-secondary text-[18px] md:text-[22px] leading-[1.7] max-w-[540px]">
                  {project.brief}
                </p>
              </CinematicReveal>
            </div>
            
            <div className="w-full lg:w-[55%]">
              <CinematicReveal delay={0.2}>
                <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-6 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-accent/50" />
                  {project.challengeTitle}
                </div>
                <p className="font-inter font-light text-secondary text-[16px] leading-[1.75] max-w-[540px]">
                  {project.challengeText}
                </p>
              </CinematicReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Full mockup showcase */}
      <section className="py-[72px] md:py-[140px] bg-[#0F0F0F]">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          <CinematicReveal>
            <div className="relative w-full h-[50vh] md:h-[80vh] rounded-[4px] overflow-hidden bg-[#080808] border border-[#1A1A1A] drop-shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,110,0.06)_0%,transparent_70%)]" />
              <Image
                src={project.showcaseImage}
                alt={`${project.name} Interface`}
                fill
                className="object-cover object-top relative z-10"
              />
            </div>
          </CinematicReveal>
        </div>
      </section>

      {/* Section 4: What was built */}
      <section className="py-[72px] md:py-[140px] bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          <CinematicReveal>
            <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-10 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-accent/50" />
              EXECUTION
            </div>
            <h2 className="font-cormorant text-[48px] md:text-[64px] text-primary mb-20 tracking-tight">
              What was built.
            </h2>
          </CinematicReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 border-t border-[#1E1E1E] pt-16">
            {project.features.map((feature, i) => (
              <CinematicReveal key={i} delay={0.1 + i * 0.1}>
                <div className="font-inter text-accent text-[11px] font-medium mb-6">0{i + 1}</div>
                <h3 className="font-inter text-[17px] text-primary font-medium mb-4">{feature.title}</h3>
                <p className="font-inter font-light text-secondary text-[15px] leading-[1.75]">
                  {feature.desc}
                </p>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Responsive Showcase */}
      <section className="py-[72px] md:py-[140px] bg-[#080808] border-t border-[#1A1A1A]">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          <CinematicReveal>
            <div className="text-center mb-16">
              <h2 className="font-cormorant text-[42px] text-primary">Responsive Precision</h2>
            </div>
          </CinematicReveal>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 h-auto md:h-[600px]">
            <CinematicReveal className="w-full md:w-1/2 h-[400px] md:h-full relative bg-[#0F0F0F] rounded-[4px] border border-[#1A1A1A] overflow-hidden">
              <Image src={project.desktopImage} alt="Desktop" fill className="object-cover object-top opacity-90" />
            </CinematicReveal>
            
            <div className="w-full md:w-1/2 h-full flex flex-row gap-8">
              <CinematicReveal delay={0.2} className="w-1/2 h-[300px] md:h-full relative bg-[#0F0F0F] rounded-[4px] border border-[#1A1A1A] overflow-hidden">
                <Image src={project.tabletImage} alt="Tablet" fill className="object-cover object-top opacity-90" />
              </CinematicReveal>
              
              <CinematicReveal delay={0.4} className="w-1/2 h-[300px] md:h-full relative bg-[#0F0F0F] rounded-[4px] border border-[#1A1A1A] overflow-hidden">
                <Image src={project.mobileImage} alt="Mobile" fill className="object-cover object-top opacity-90" />
              </CinematicReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Next Project Link */}
      <Link href={`/work/${project.next}`} className="group block w-full py-[120px] md:py-[160px] bg-[#0F0F0F] hover:bg-[#141414] transition-colors border-t border-[#1A1A1A]">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px] text-center flex flex-col items-center">
          <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] mb-8 flex justify-center items-center gap-4">
            <span className="w-4 h-[1px] bg-accent/50" />
            NEXT PROJECT
            <span className="w-4 h-[1px] bg-accent/50" />
          </div>
          <h2 className="font-cormorant text-[48px] md:text-[80px] text-primary flex items-center justify-center gap-6">
            {project.nextName}
            <span className="text-accent transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:translate-x-6">→</span>
          </h2>
        </div>
      </Link>
    </div>
  );
}
