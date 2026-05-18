import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#060606] border-t border-[#1A1A1A] pt-20 pb-10 mt-auto relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-[1440px]">
        {/* Top Row: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Column 1: Monogram & Tagline */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="font-cormorant text-[32px] text-accent font-semibold leading-none">
              Aaryan Soni
            </Link>
            <p className="font-inter font-light text-[14px] text-tertiary max-w-[200px] leading-[1.6]">
              Premium web experiences for brands that mean business.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-6">
            <div className="font-inter font-medium text-[11px] tracking-[0.2em] text-accent uppercase">
              EXPLORE
            </div>
            <nav className="flex flex-col gap-4">
              <Link href="/" className="font-inter font-light text-[15px] text-secondary hover:text-primary transition-colors w-fit">Home</Link>
              <Link href="/work" className="font-inter font-light text-[15px] text-secondary hover:text-primary transition-colors w-fit">Work</Link>
              <Link href="/about" className="font-inter font-light text-[15px] text-secondary hover:text-primary transition-colors w-fit">About</Link>
              <Link href="/services" className="font-inter font-light text-[15px] text-secondary hover:text-primary transition-colors w-fit">Services</Link>
              <Link href="/contact" className="font-inter font-light text-[15px] text-secondary hover:text-primary transition-colors w-fit">Contact</Link>
            </nav>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col gap-6">
            <div className="font-inter font-medium text-[11px] tracking-[0.2em] text-accent uppercase">
              SERVICES
            </div>
            <ul className="flex flex-col gap-4">
              <li className="font-inter font-light text-[15px] text-secondary">Web Design</li>
              <li className="font-inter font-light text-[15px] text-secondary">Brand Sites</li>
              <li className="font-inter font-light text-[15px] text-secondary">Portfolio Sites</li>
              <li className="font-inter font-light text-[15px] text-secondary">Business Websites</li>
              <li className="font-inter font-light text-[15px] text-secondary">Landing Pages</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="flex flex-col gap-6">
            <div className="font-inter font-medium text-[11px] tracking-[0.2em] text-accent uppercase">
              GET IN TOUCH
            </div>
            <div className="flex flex-col gap-4">
              <a href="mailto:heyaaryanbuilds@gmail.com" className="font-inter font-light text-[15px] text-accent hover:text-accent-light transition-colors w-fit">
                heyaaryanbuilds@gmail.com
              </a>
              <p className="font-inter font-light text-[15px] text-secondary">
                India — Working Globally
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-inter font-light text-[13px] text-accent">Available for Projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-[#1A1A1A] pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-inter text-[12px] text-tertiary">
            © {new Date().getFullYear()} Aaryan Soni. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" target="_blank" rel="noopener noreferrer" className="font-inter text-[12px] text-tertiary hover:text-accent transition-colors">
              LinkedIn
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="font-inter text-[12px] text-tertiary hover:text-accent transition-colors">
              GitHub
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="font-inter text-[12px] text-tertiary hover:text-accent transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
