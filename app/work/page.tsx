"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CinematicReveal } from "@/components/CinematicReveal";

const CATEGORIES = ["All", "Automotive", "Hospitality", "Creative", "Real Estate"];

const PROJECTS = [
  {
    id: "elite-drive",
    num: "01",
    category: "Automotive",
    title: "Car Rentals",
    description: "Premium car rental platform — cinematic branding, fleet showcase, and conversion-focused booking experience.",
    image: "/projects/car-rentals/1.png",
    url: "https://aaryancarrentals.vercel.app/",
    status: "live"
  },
  {
    id: "noir-cafe",
    num: "02",
    category: "Hospitality",
    title: "Noir Cafe",
    description: "Modern brand identity and web experience for an artisan cafe concept.",
    image: "/projects/cafe/1.png",
    url: "https://noircafe-opal.vercel.app/",
    status: "live"
  },
  {
    id: "visual-identity",
    num: "03",
    category: "Creative",
    title: "Visual Identity",
    description: "Ultra-minimalist, stark personal branding and portfolio for a leading visual artist.",
    image: "/projects/graphic/1.png",
    url: "https://graphicdesignerdev.netlify.app/",
    status: "live"
  },
  {
    id: "catalpa-realty",
    num: "04",
    category: "Real Estate",
    title: "Catalpa Realty",
    description: "WordPress real estate platform with advanced property filtering and luxury aesthetic.",
    image: "/projects/real-estate/1.png",
    url: "/work/catalpa-realty/maintenance",
    status: "live"
  }
];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  // Dynamic SEO Meta Title
  useEffect(() => {
    document.title = "Work | Aaryan Soni — Premium Web Designer";
  }, []);

  const filteredProjects = PROJECTS.filter(project => 
    activeFilter === "All" ? true : project.category === activeFilter
  );

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 md:pb-[160px] bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
        {/* Hero */}
        <CinematicReveal>
          <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-8 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-accent/50" />
            WORK
          </div>
          <h1 className="font-cormorant text-[56px] md:text-[80px] leading-[1.05] text-primary mb-6 tracking-[-0.02em]">
            Selected Projects.
          </h1>
          <p className="font-inter font-light text-[#888888] text-[17px] md:text-[19px] max-w-[520px] mb-16 leading-[1.6]">
            A focused collection of premium digital experiences built for ambitious brands.
          </p>
        </CinematicReveal>

        {/* Filter Bar */}
        <CinematicReveal delay={0.2}>
          <div className="flex flex-wrap items-center gap-6 md:gap-10 border-b border-[#1A1A1A] pb-6 mb-16">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`relative font-inter text-[13px] tracking-[0.1em] uppercase transition-colors duration-300 pb-2 ${
                  activeFilter === category ? "text-primary" : "text-tertiary hover:text-secondary"
                }`}
              >
                {category}
                {activeFilter === category && (
                  <motion.div 
                    layoutId="activeFilter"
                    className="absolute bottom-[-2px] left-0 right-0 h-[2px] bg-accent"
                  />
                )}
              </button>
            ))}
          </div>
        </CinematicReveal>

        {/* Projects Grid */}
        <div className="flex flex-col gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full ${index > 0 && index % 2 !== 0 && filteredProjects.length > 2 ? 'md:w-3/4 self-end' : ''} ${index > 0 && index % 2 === 0 ? 'md:w-3/4' : ''}`}
              >
                <div 
                  onClick={() => project.status === 'live' && window.open(project.url, "_blank")}
                  className={`project-card cursor-none group block relative w-full h-[500px] md:h-[680px] rounded-[4px] overflow-hidden border border-[#1E1E1E] bg-[#0A0A0A] ${project.status === 'coming-soon' ? 'cursor-default' : ''}`}
                >
                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-accent z-20 transition-all duration-500 ease-out group-hover:w-full" />
                  
                  <motion.div className="absolute inset-0 w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className={`object-cover object-center transition-all duration-700 ${project.status === 'coming-soon' ? 'opacity-30 grayscale' : 'opacity-80 mix-blend-luminosity group-hover:mix-blend-normal'}`}
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent transition-opacity duration-500 group-hover:opacity-85" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8 transition-transform duration-500 ease-out group-hover:-translate-y-2">
                    <div className="w-full max-w-[600px]">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="font-inter text-[11px] text-accent">{project.num}</span>
                        <span className="w-4 h-[1px] bg-border-subtle" />
                        <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em]">{project.category}</span>
                      </div>
                      <h3 className="font-cormorant text-[38px] md:text-[52px] text-primary mb-4 leading-none">
                        {project.title}
                      </h3>
                      <p className="font-inter font-light text-secondary text-[15px] md:text-[16px] leading-[1.7]">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      {project.status === 'live' ? (
                        <>
                          <Link 
                            href={`/work/${project.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-accent font-inter text-[13px] tracking-[0.1em] uppercase whitespace-nowrap hover:underline z-10"
                          >
                            View Case Study →
                          </Link>
                          <button 
                            onClick={(e) => { e.stopPropagation(); window.open(project.url, '_blank'); }}
                            className="hidden md:flex border border-accent/30 hover:border-accent text-accent px-6 py-3 font-inter text-[12px] tracking-[0.1em] uppercase transition-colors z-10"
                          >
                            Visit Live Site ↗
                          </button>
                        </>
                      ) : (
                        <span className="border border-[#333] text-[#666] px-6 py-3 font-inter text-[12px] tracking-[0.1em] uppercase">
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
