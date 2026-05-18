"use client";

import { CinematicReveal } from "@/components/CinematicReveal";

const SERVICES = [
  {
    num: "01",
    title: "Premium Web Design",
    description: "Every layout decision increases perceived value before a single word is read. We build custom bespoke visual directions that frame your brand as premium.",
    deliverables: ["Custom UI/UX Prototypes", "Visual Identity Design", "Motion & Animation Archetype", "Premium Typography Selection"],
    timeline: "2-3 Weeks"
  },
  {
    num: "02",
    title: "High-Performance Brand Sites",
    description: "Multi-page high-end corporate presence built with Next.js, React, and Vanilla Tailwind. Includes custom layouts, flawless navigation flow, and dynamic micro-interactions.",
    deliverables: ["React / Next.js Implementation", "Vibrant Gradients & Custom styling", "Full On-Page SEO Engineering", "Ultra-fast page speed index"],
    timeline: "3-4 Weeks"
  },
  {
    num: "03",
    title: "Cinematic Portfolio Sites",
    description: "Dedicated showcases built specifically for creative professionals, photographers, interior designers, and architects. Features gallery systems and filter transitions.",
    deliverables: ["Filterable Gallery Grids", "Dynamic Case Studies", "High-Resolution Image optimization", "Fluid Page Transitions"],
    timeline: "2 Weeks"
  },
  {
    num: "04",
    title: "Service & Business Platforms",
    description: "Fully loaded web fronts designed specifically for real estate firms, fitness gyms, car rentals, and luxury service businesses. Includes reservation pipelines and CTAs.",
    deliverables: ["Booking & Scheduling integrations", "WhatsApp & Lead Funnel wiring", "Trust-signals and reviews boards", "Dedicated Fleet / Product catalog"],
    timeline: "4 Weeks"
  },
  {
    num: "05",
    title: "Conversion Landing Pages",
    description: "Laser-focused single page funnels built to transform high-value ad traffic into paying business leads. Ideal for independent gym owners, coaches, and luxury rentals.",
    deliverables: ["A/B Testing Ready Wireframe", "Persuasive Copywriting structure", "Lead-capture email pipelines", "Sticky CTA navigation panels"],
    timeline: "1 Week"
  }
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 md:pb-[160px] bg-background relative overflow-hidden">
      {/* Decorative Monogram */}
      <div className="absolute bottom-[-5%] left-[-2%] font-cormorant text-[300px] leading-none text-[#0F0F0F] select-none pointer-events-none z-0 overflow-hidden">
        AS
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-[1440px] relative z-10">
        
        {/* Section 1: Hero */}
        <div className="flex flex-col items-center text-center mb-[100px] md:mb-[140px]">
          <CinematicReveal>
            <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium mb-8 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-accent/50" />
              OUR CAPABILITIES
              <span className="w-8 h-[1px] bg-accent/50" />
            </div>
            <h1 className="font-cormorant text-[64px] md:text-[88px] leading-[1.05] text-primary mb-6 tracking-[-0.02em]">
              Crafted to perform <br /> and impress.
            </h1>
            <p className="font-inter font-light text-[#8A8480] text-[18px] md:text-[20px] max-w-[600px] mx-auto leading-[1.6]">
              A complete list of premium design & development services designed to elevate small businesses, creative studios, and luxury ventures.
            </p>
          </CinematicReveal>
        </div>

        {/* Section 2: Services Grid */}
        <div className="flex flex-col gap-12 mb-[120px] md:mb-[180px]">
          {SERVICES.map((service, index) => (
            <CinematicReveal key={service.num} delay={0.1 * index}>
              <div className="group border-t border-[#1C1C1C] pt-12 pb-8 flex flex-col lg:flex-row gap-8 lg:gap-16 hover:bg-[#0A0A0A]/50 transition-colors px-4 rounded-[2px]">
                {/* Left col: Num & Title */}
                <div className="w-full lg:w-[35%] flex gap-6 md:gap-10">
                  <div className="font-inter text-accent text-[14px] font-medium pt-1">{service.num}</div>
                  <div>
                    <h2 className="font-cormorant text-[32px] md:text-[40px] text-primary leading-tight font-light group-hover:text-accent transition-colors">
                      {service.title}
                    </h2>
                    <div className="font-inter text-[11px] text-[#555] tracking-[0.1em] uppercase mt-2">
                      TIMELINE: {service.timeline}
                    </div>
                  </div>
                </div>

                {/* Mid col: Description */}
                <div className="w-full lg:w-[40%]">
                  <p className="font-inter font-light text-secondary text-[15px] md:text-[16px] leading-[1.75]">
                    {service.description}
                  </p>
                </div>

                {/* Right col: Deliverables List */}
                <div className="w-full lg:w-[25%] flex flex-col gap-3">
                  <div className="font-inter text-[11px] text-accent tracking-[0.2em] uppercase font-semibold mb-2">DELIVERABLES</div>
                  <ul className="flex flex-col gap-2">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="font-inter font-light text-[14px] text-tertiary flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CinematicReveal>
          ))}
        </div>


        {/* Section 4: Process / Workflow */}
        <section className="py-12 border-t border-[#1C1C1C]">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="w-full lg:w-1/3">
              <CinematicReveal>
                <h2 className="font-cormorant text-[42px] md:text-[48px] text-primary leading-tight mb-6">
                  Our structured process.
                </h2>
                <p className="font-inter font-light text-secondary text-[15px] md:text-[16px] leading-relaxed">
                  We don&apos;t just code; we design strategic business systems. Here is exactly how we deliver premium projects from scratch.
                </p>
              </CinematicReveal>
            </div>

            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {[
                { step: "01", name: "Brand Discovery", desc: "We study your business positioning, core audience, competitor landscape, and target metrics." },
                { step: "02", name: "Premium Design System", desc: "We build tailored color palettes, unique visual assets, and high-fashion typographic systems." },
                { step: "03", name: "Development & Tuning", desc: "We code custom interfaces using modern clean architectures, prioritizing load speed and performance metrics." },
                { step: "04", name: "Launch & Lead Setup", desc: "We configure direct lead-capture lines (WhatsApp, booking grids) and hand over keys." }
              ].map((step, idx) => (
                <CinematicReveal key={idx} delay={idx * 0.1}>
                  <div className="flex gap-6">
                    <div className="font-inter text-accent text-[12px] font-bold mt-1">{step.step}</div>
                    <div>
                      <h3 className="font-inter text-[16px] text-primary font-medium mb-3">{step.name}</h3>
                      <p className="font-inter font-light text-secondary text-[14px] leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </CinematicReveal>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
