"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CinematicReveal, CinematicTextReveal } from "@/components/CinematicReveal";
import { Marquee } from "@/components/Marquee";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yDevice = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[100vh] flex items-center pt-24 pb-16 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px] relative z-10 flex flex-col lg:flex-row items-center pt-12 md:pt-0">
          {/* Left Content */}
          <div className="w-full lg:w-[60%] flex flex-col z-20">
            <CinematicReveal delay={0.1}>
              <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-12 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-accent/50" />
                PREMIUM WEB DESIGNER
              </div>
            </CinematicReveal>

            <h1 className="font-cormorant text-[48px] md:text-[88px] lg:text-[96px] leading-[1.05] text-primary font-normal tracking-[-0.02em]">
              <CinematicTextReveal text="Websites that make" delay={0.2} />
              <CinematicTextReveal text="businesses feel" delay={0.4} />
              <CinematicTextReveal text="expensive." delay={0.6} className="text-accent italic pr-4" />
            </h1>

            <CinematicReveal delay={0.8}>
              <p className="font-inter font-light text-[17px] md:text-[19px] text-secondary max-w-[520px] mt-8 leading-[1.75]">
                I design and build premium websites for service businesses,
                creative professionals, and luxury brands that need to look
                as good as they are.
              </p>
            </CinematicReveal>

            <CinematicReveal delay={1.0}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-[52px]">
                <Link
                  href="/work"
                  className="group relative flex items-center justify-center bg-transparent text-accent border border-accent font-inter font-medium px-8 h-[52px] rounded-[2px] overflow-hidden transition-colors"
                >
                  <div className="absolute inset-0 bg-accent translate-y-[101%] group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.77,0,0.18,1)]" />
                  <span className="relative z-10 group-hover:text-background transition-colors duration-400 flex items-center gap-2 text-[13px] tracking-[0.1em] uppercase">
                    View Work 
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="group relative text-secondary hover:text-primary font-inter font-medium text-[14px] transition-colors"
                >
                  Start a Project
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              </div>
            </CinematicReveal>

            <CinematicReveal delay={1.2}>
              <div className="w-full max-w-[520px] h-[1px] bg-border-subtle mt-[72px] mb-8" />
              <div className="flex items-center gap-8 md:gap-12 divide-x divide-border">
                <div className="flex flex-col pr-8 md:pr-12">
                  <span className="font-cormorant text-[42px] md:text-[52px] text-accent leading-none">04</span>
                  <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em] mt-2">Projects</span>
                </div>
                <div className="flex flex-col px-8 md:px-12">
                  <span className="font-cormorant text-[42px] md:text-[52px] text-accent leading-none">03</span>
                  <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em] mt-2">Industries</span>
                </div>
                <div className="flex flex-col pl-8 md:pl-12">
                  <span className="font-cormorant text-[42px] md:text-[52px] text-accent leading-none">100%</span>
                  <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em] mt-2">Satisfaction</span>
                </div>
              </div>
            </CinematicReveal>
          </div>

          {/* Right Image */}
          <div className="hidden lg:block w-[40%] absolute right-[5%] top-1/2 -translate-y-1/2 z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,110,0.06)_0%,transparent_70%)] w-[600px] h-[600px] -left-20 top-1/2 -translate-y-1/2 pointer-events-none" />
            <motion.div 
              style={{ y: yDevice }}
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/3] rounded-[4px] overflow-hidden border border-[#1A1A1A] bg-[#0E0E0E] drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)]"
            >
              {/* Browser Header Bar */}
              <div className="h-8 bg-[#0A0A0A] border-b border-[#1A1A1A] flex items-center px-4 gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#242424] inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#242424] inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#242424] inline-block" />
                <span className="ml-4 font-inter text-[10px] text-tertiary select-none">aaryancarrentals.app</span>
              </div>
              <div className="relative w-full h-[calc(100%-2rem)]">
                <Image
                  src="/projects/car-rentals/1.png"
                  alt="Aaryan Car Rentals Live Website"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-70">
          <span className="font-inter text-[9px] text-accent tracking-[0.3em] uppercase mb-4">Scroll</span>
          <div className="w-[1px] h-[60px] bg-border-subtle relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/2 bg-accent"
              animate={{ y: [0, 60] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        </div>
      </section>

      <Marquee />

      {/* Selected Work Section */}
      <section className="py-[72px] md:py-[140px] bg-background relative z-10">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
            <CinematicReveal>
              <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-12 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-accent/50" />
                SELECTED WORK
              </div>
              <h2 className="font-cormorant text-[48px] md:text-[64px] leading-[1.1] text-primary tracking-tight">
                Projects built to <br /> perform and impress.
              </h2>
            </CinematicReveal>
            
            <CinematicReveal delay={0.2}>
              <Link href="/work" className="group flex items-center gap-2 text-accent font-inter font-medium text-[14px]">
                View All Work 
                <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
              </Link>
            </CinematicReveal>
          </div>

          <div className="flex flex-col gap-6 md:gap-8">
            {/* Project 01 (Hero Card) */}
            <CinematicReveal delay={0.3}>
              <div 
                onClick={() => window.open("https://aaryancarrentals.vercel.app/", "_blank")}
                className="project-card cursor-none group block relative w-full h-[500px] md:h-[680px] rounded-[4px] overflow-hidden border border-[#1E1E1E] bg-[#0A0A0A]"
              >
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-accent z-20 transition-all duration-500 ease-out group-hover:w-full" />
                
                <motion.div className="absolute inset-0 w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                  <Image
                    src="/projects/car-rentals/1.png"
                    alt="Car Rentals"
                    fill
                    className="object-cover object-center opacity-85 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent transition-opacity duration-500 group-hover:opacity-85" />
                
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8 transition-transform duration-500 ease-out group-hover:-translate-y-2">
                  <div className="w-full max-w-[600px]">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="font-inter text-[11px] text-accent">01</span>
                      <span className="w-4 h-[1px] bg-border-subtle" />
                      <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em]">Automotive / LuxuryFront</span>
                    </div>
                    <h3 className="font-cormorant text-[38px] md:text-[52px] text-primary mb-4 leading-none">
                      Car Rentals
                    </h3>
                    <p className="font-inter font-light text-secondary text-[15px] md:text-[16px] leading-[1.7]">
                      Premium car rental platform — cinematic branding, booking experience, and luxury perception.
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <Link 
                      href="/work/elite-drive"
                      onClick={(e) => e.stopPropagation()}
                      className="text-accent font-inter text-[13px] tracking-[0.1em] uppercase whitespace-nowrap hover:underline z-10"
                    >
                      View Case Study →
                    </Link>
                    <button 
                      onClick={(e) => { e.stopPropagation(); window.open('https://aaryancarrentals.vercel.app/', '_blank'); }}
                      className="hidden md:flex border border-accent/30 hover:border-accent text-accent px-6 py-3 font-inter text-[12px] tracking-[0.1em] uppercase transition-colors z-10"
                    >
                      Visit Live Site ↗
                    </button>
                  </div>
                </div>
              </div>
            </CinematicReveal>

            {/* Project 02 + 03 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-5">
              <CinematicReveal delay={0.4} className="w-full md:w-1/2">
                <div 
                  onClick={() => window.open("https://noircafe-opal.vercel.app/", "_blank")}
                  className="project-card cursor-none group block relative w-full h-[450px] md:h-[560px] rounded-[4px] overflow-hidden border border-[#1E1E1E] bg-[#0A0A0A]"
                >
                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-accent z-20 transition-all duration-500 ease-out group-hover:w-full" />
                  
                  <motion.div className="absolute inset-0 w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                    <Image
                      src="/projects/cafe/1.png"
                      alt="Noir Cafe"
                      fill
                      className="object-cover object-center opacity-85 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent transition-opacity duration-500 group-hover:opacity-85" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col justify-end transition-transform duration-500 ease-out group-hover:-translate-y-2">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="font-inter text-[11px] text-accent">02</span>
                      <span className="w-4 h-[1px] bg-border-subtle" />
                      <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em]">Hospitality / Branding</span>
                    </div>
                    <h3 className="font-cormorant text-[32px] md:text-[40px] text-primary mb-3 leading-none">
                      Noir Cafe
                    </h3>
                    <p className="font-inter font-light text-secondary text-[14px] md:text-[15px] max-w-[340px] leading-[1.6]">
                      Modern brand identity and web experience for an artisan cafe.
                    </p>
                    <div className="flex items-center gap-6 mt-6">
                      <Link 
                        href="/work/noir-cafe"
                        onClick={(e) => e.stopPropagation()}
                        className="text-accent font-inter text-[12px] tracking-[0.1em] uppercase hover:underline z-10"
                      >
                        View Case Study →
                      </Link>
                      <button 
                        onClick={(e) => { e.stopPropagation(); window.open('https://noircafe-opal.vercel.app/', '_blank'); }}
                        className="hidden md:flex border border-accent/30 hover:border-accent text-accent px-4 py-2 font-inter text-[11px] tracking-[0.1em] uppercase transition-colors z-10"
                      >
                        Visit Live ↗
                      </button>
                    </div>
                  </div>
                </div>
              </CinematicReveal>

              <CinematicReveal delay={0.5} className="w-full md:w-1/2">
                <div 
                  onClick={() => window.open("https://graphicdesignerdev.netlify.app/", "_blank")}
                  className="project-card cursor-none group block relative w-full h-[450px] md:h-[560px] rounded-[4px] overflow-hidden border border-[#1E1E1E] bg-[#0A0A0A]"
                >
                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-accent z-20 transition-all duration-500 ease-out group-hover:w-full" />
                  
                  <motion.div className="absolute inset-0 w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                    <Image
                      src="/projects/graphic/1.png"
                      alt="Visual Identity"
                      fill
                      className="object-cover object-center opacity-85 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent transition-opacity duration-500 group-hover:opacity-85" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col justify-end transition-transform duration-500 ease-out group-hover:-translate-y-2">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="font-inter text-[11px] text-accent">03</span>
                      <span className="w-4 h-[1px] bg-border-subtle" />
                      <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em]">Creative / Portfolio</span>
                    </div>
                    <h3 className="font-cormorant text-[32px] md:text-[40px] text-primary mb-3 leading-none">
                      Visual Identity
                    </h3>
                    <p className="font-inter font-light text-secondary text-[14px] md:text-[15px] max-w-[340px] leading-[1.6]">
                      Personal branding and portfolio for a visual creative.
                    </p>
                    <div className="flex items-center gap-6 mt-6">
                      <Link 
                        href="/work/visual-identity"
                        onClick={(e) => e.stopPropagation()}
                        className="text-accent font-inter text-[12px] tracking-[0.1em] uppercase hover:underline z-10"
                      >
                        View Case Study →
                      </Link>
                      <button 
                        onClick={(e) => { e.stopPropagation(); window.open('https://graphicdesignerdev.netlify.app/', '_blank'); }}
                        className="hidden md:flex border border-accent/30 hover:border-accent text-accent px-4 py-2 font-inter text-[11px] tracking-[0.1em] uppercase transition-colors z-10"
                      >
                        Visit Live ↗
                      </button>
                    </div>
                  </div>
                </div>
              </CinematicReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-[72px] md:py-[140px] bg-[#0F0F0F] relative">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
            <div className="w-full lg:w-[48%] relative">
              <CinematicReveal className="relative w-full h-[400px] md:h-[700px] rounded-[4px] overflow-hidden border border-[#1A1A1A] bg-[#0E0E0E]">
                <Image
                  src="/projects/graphic/4.png"
                  alt="Philosophy Image"
                  fill
                  className="object-cover object-center opacity-90 transition-opacity duration-500"
                />
              </CinematicReveal>
            </div>
            
            <div className="w-full lg:w-[48%] flex flex-col justify-center">
              <CinematicReveal>
                <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-10 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-accent/50" />
                  DESIGN PHILOSOPHY
                </div>
                <h2 className="font-cormorant text-[42px] md:text-[56px] leading-[1.05] text-primary mb-12 md:mb-20">
                  Every pixel <br className="hidden md:block" />
                  has a purpose.
                </h2>
              </CinematicReveal>

              <div className="flex flex-col">
                <CinematicReveal delay={0.2}>
                  <div className="border-t border-[#1E1E1E] py-8 flex gap-6 md:gap-10">
                    <div className="font-inter text-accent text-[11px] font-medium pt-1">01</div>
                    <div>
                      <h3 className="font-inter text-[17px] text-primary font-medium mb-3">Perception before information</h3>
                      <p className="font-inter font-light text-secondary text-[15px] md:text-[16px] leading-[1.75] max-w-[480px]">
                        Premium brands are chosen with the eyes before the mind. Every layout decision increases perceived value before a word is read.
                      </p>
                    </div>
                  </div>
                </CinematicReveal>
                
                <CinematicReveal delay={0.3}>
                  <div className="border-t border-[#1E1E1E] py-8 flex gap-6 md:gap-10">
                    <div className="font-inter text-accent text-[11px] font-medium pt-1">02</div>
                    <div>
                      <h3 className="font-inter text-[17px] text-primary font-medium mb-3">Outcomes before features</h3>
                      <p className="font-inter font-light text-secondary text-[15px] md:text-[16px] leading-[1.75] max-w-[480px]">
                        The technology is invisible. What matters is whether your website converts visitors and makes your business look credible.
                      </p>
                    </div>
                  </div>
                </CinematicReveal>

                <CinematicReveal delay={0.4}>
                  <div className="border-t border-b border-[#1E1E1E] py-8 flex gap-6 md:gap-10">
                    <div className="font-inter text-accent text-[11px] font-medium pt-1">03</div>
                    <div>
                      <h3 className="font-inter text-[17px] text-primary font-medium mb-3">Restraint as a craft</h3>
                      <p className="font-inter font-light text-secondary text-[15px] md:text-[16px] leading-[1.75] max-w-[480px]">
                        Knowing what to remove is harder than knowing what to add. The most expensive-feeling sites are defined by what isn&apos;t there.
                      </p>
                    </div>
                  </div>
                </CinematicReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Strip Section */}
      <section className="bg-background w-full overflow-x-auto hide-scrollbar border-b border-[#1A1A1A]">
        <div className="flex w-max min-w-full">
          {[
            { title: "Premium Business Websites", desc: "Corporate digital presence." },
            { title: "Creative Portfolios", desc: "For visual professionals." },
            { title: "Luxury Brand Sites", desc: "High-end retail & service." },
            { title: "Landing Pages", desc: "Conversion optimized." },
            { title: "Local Business Sites", desc: "Dominate local markets." },
            { title: "Visual Redesigns", desc: "Aesthetic overhauls." },
          ].map((service, i) => (
            <div key={i} className="group flex-1 min-w-[280px] md:min-w-[0] border-r border-[#1A1A1A] p-8 md:p-12 hover:bg-[#0F0F0F] transition-colors relative border-t-2 border-transparent hover:border-accent">
              <div className="font-inter text-accent text-[11px] font-medium mb-8">0{i + 1}</div>
              <h3 className="font-inter text-[16px] text-primary font-medium mb-2">{service.title}</h3>
              <p className="font-inter font-light text-[14px] text-tertiary mb-12">{service.desc}</p>
              <div className="absolute bottom-8 right-8 text-accent opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-[72px] md:py-[140px] bg-[#0A0A0A]">
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
          <div className="flex flex-col lg:flex-row gap-20 lg:gap-32 items-center">
            {/* Left Stats */}
            <div className="w-full lg:w-[45%] flex flex-col gap-10">
              <CinematicReveal delay={0.1}>
                <div className="flex flex-col pb-10 border-b border-[#1E1E1E]">
                  <span className="font-cormorant text-[64px] md:text-[88px] text-accent leading-none">04</span>
                  <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em] mt-4">Projects Delivered</span>
                </div>
              </CinematicReveal>
              <CinematicReveal delay={0.2}>
                <div className="flex flex-col pb-10 border-b border-[#1E1E1E]">
                  <span className="font-cormorant text-[64px] md:text-[88px] text-accent leading-none">03</span>
                  <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em] mt-4">Industries Served</span>
                </div>
              </CinematicReveal>
              <CinematicReveal delay={0.3}>
                <div className="flex flex-col">
                  <span className="font-cormorant text-[64px] md:text-[88px] text-accent leading-none">100%</span>
                  <span className="font-inter text-[11px] text-tertiary uppercase tracking-[0.2em] mt-4">Client Satisfaction</span>
                </div>
              </CinematicReveal>
            </div>

            {/* Right Testimonial */}
            <div className="w-full lg:w-[55%] relative">
              <CinematicReveal delay={0.4}>
                <span className="absolute -top-16 -left-10 font-cormorant text-[120px] text-[#1A1A1A] leading-none pointer-events-none select-none">
                  &quot;
                </span>
                <div className="relative z-10 flex flex-col">
                  <div className="flex items-center gap-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#C8A96E" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="font-cormorant italic text-[24px] md:text-[32px] text-primary leading-[1.6] max-w-[600px] mb-8">
                    The website Aaryan built for our business completely changed how clients perceive us. We looked premium before we said a word.
                  </blockquote>
                  <cite className="font-inter font-normal text-[14px] text-secondary not-italic">
                    — Director, Car Rentals
                  </cite>
                </div>
              </CinematicReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[120px] md:py-[160px] bg-[#0D0D0D] text-center border-t border-[#1A1A1A]">
        <div className="container mx-auto px-6 max-w-[800px] flex flex-col items-center">
          <CinematicReveal>
            <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-8 flex justify-center items-center gap-4">
              <span className="w-4 h-[1px] bg-accent/50" />
              READY TO BUILD
              <span className="w-4 h-[1px] bg-accent/50" />
            </div>
            
            <h2 className="font-cormorant text-[56px] md:text-[80px] leading-[1.05] text-primary mb-6">
              Have a project <br /> in mind?
            </h2>
            
            <p className="font-inter font-light text-[17px] md:text-[19px] text-secondary max-w-[480px] mx-auto mb-16 leading-[1.6]">
              Tell me what you&apos;re building. I&apos;ll get back within 24 hours.
            </p>
            
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center bg-accent text-[#080808] font-inter font-semibold text-[13px] tracking-[0.1em] uppercase px-[48px] h-[60px] rounded-[2px] hover:bg-accent-light hover:scale-[1.02] transition-all duration-300"
            >
              Start a Project →
            </Link>

            <div className="mt-12 pt-12 border-t border-[#1C1C1C] w-full flex flex-col items-center gap-2">
              <span className="font-inter text-[14px] text-secondary">Or reach directly:</span>
              <a href="mailto:heyaaryanbuilds@gmail.com" className="font-inter text-[16px] text-accent hover:text-accent-light transition-colors">
                heyaaryanbuilds@gmail.com
              </a>
            </div>
          </CinematicReveal>
        </div>
      </section>
    </div>
  );
}
