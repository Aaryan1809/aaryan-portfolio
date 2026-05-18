"use client";

import { CinematicReveal } from "@/components/CinematicReveal";
import { useState, useEffect } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    projectType: "Business Website",
    budgetRange: "Prefer to discuss",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Dynamic SEO Meta Title
  useEffect(() => {
    document.title = "Start a Project | Aaryan Soni";
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          access_key: "8b6fd07b-bd8e-4492-b512-cd2df42c8e73",
          subject: `✨ New Portfolio Inquiry: ${formData.projectType} from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          name: formData.name,
          company: formData.company || "Not Specified",
          projectType: formData.projectType,
          budgetRange: formData.budgetRange,
          message: formData.message
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          company: "",
          email: "",
          projectType: "Business Website",
          budgetRange: "Prefer to discuss",
          message: ""
        });
      } else {
        setErrorMsg(data.message || "The mail server is currently offline. Please email me directly at heyaaryanbuilds@gmail.com.");
      }
    } catch (err: unknown) {
      console.error("Mail submission error:", err);
      setErrorMsg("Failed to connect to the server. Please try again shortly or reach me via direct email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              LET&apos;S BUILD
              <span className="w-8 h-[1px] bg-accent/50" />
            </div>
            <h1 className="font-cormorant text-[64px] md:text-[88px] leading-[1.05] text-primary mb-6 tracking-[-0.02em]">
              Start a project.
            </h1>
            <p className="font-inter font-light text-[#8A8480] text-[18px] md:text-[20px] max-w-[500px] mx-auto leading-[1.6]">
              Tell me about your business. I&apos;ll get back to you within 24 hours.
            </p>
          </CinematicReveal>
        </div>

        {/* Section 2: Contact Split */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Contact Info */}
          <div className="w-full lg:w-1/2 flex flex-col pt-4">
            <CinematicReveal delay={0.1}>
              <div className="flex flex-col gap-12">
                
                {/* Direct Contact */}
                <div className="flex flex-col gap-6">
                  <div className="text-accent text-[11px] font-inter uppercase tracking-[0.2em] font-medium">
                    DIRECT CONTACT
                  </div>
                  <a href="mailto:heyaaryanbuilds@gmail.com" className="font-cormorant text-[32px] md:text-[40px] text-accent hover:text-accent-light transition-colors break-all">
                    heyaaryanbuilds@gmail.com
                  </a>
                  <div className="font-inter font-light text-[16px] text-primary">
                    India — Working Globally
                  </div>
                  <div className="flex items-center gap-2 font-inter font-light text-[15px] text-secondary">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Available for new projects
                  </div>
                </div>

                {/* Socials */}
                <div className="flex items-center gap-8 border-t border-[#1C1C1C] pt-8">
                  <a href="https://www.linkedin.com/in/aaryan-soni-2327feb/" target="_blank" rel="noopener noreferrer" className="font-inter text-[13px] text-[#8A8480] hover:text-accent transition-colors uppercase tracking-[0.05em]">LinkedIn</a>
                  <a href="https://github.com/Aaryan1809" target="_blank" rel="noopener noreferrer" className="font-inter text-[13px] text-[#8A8480] hover:text-accent transition-colors uppercase tracking-[0.05em]">GitHub</a>
                </div>

                {/* Response Time */}
                <div className="flex flex-col gap-2 border-t border-[#1C1C1C] pt-8">
                  <div className="text-[#504C48] text-[11px] font-inter uppercase tracking-[0.2em]">RESPONSE TIME</div>
                  <div className="font-inter font-light text-[16px] text-primary">Within 24 hours</div>
                </div>
                
              </div>
            </CinematicReveal>
          </div>

          {/* Right: Form */}
          <div className="w-full lg:w-1/2 bg-[#0F0F0F] border border-[#1C1C1C] p-8 md:p-12 rounded-[4px]">
            <CinematicReveal delay={0.2}>
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center text-center h-full min-h-[500px]">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                    <span className="text-accent text-2xl">✓</span>
                  </div>
                  <h3 className="font-cormorant text-[32px] text-primary mb-4">Inquiry Sent.</h3>
                  <p className="font-inter font-light text-secondary max-w-[300px]">
                    Thank you for reaching out. I will get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 font-inter text-accent text-[13px] tracking-[0.1em] uppercase hover:text-accent-light"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex flex-col gap-2 w-full">
                      <label htmlFor="name" className="font-inter text-[13px] text-[#8A8480]">Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full h-[52px] bg-[#141414] border border-[#242424] rounded-[2px] px-5 font-inter font-light text-[16px] text-primary placeholder:text-[#383430] focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(200,169,110,0.08)] transition-all"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label htmlFor="company" className="font-inter text-[13px] text-[#8A8480]">Business Name (Optional)</label>
                      <input 
                        type="text" 
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full h-[52px] bg-[#141414] border border-[#242424] rounded-[2px] px-5 font-inter font-light text-[16px] text-primary placeholder:text-[#383430] focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(200,169,110,0.08)] transition-all"
                        placeholder="Business Name"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-inter text-[13px] text-[#8A8480]">Email</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full h-[52px] bg-[#141414] border border-[#242424] rounded-[2px] px-5 font-inter font-light text-[16px] text-primary placeholder:text-[#383430] focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(200,169,110,0.08)] transition-all"
                      placeholder="john@company.com"
                      required
                    />
                  </div>

                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex flex-col gap-2 w-full">
                      <label htmlFor="projectType" className="font-inter text-[13px] text-[#8A8480]">Project Type</label>
                      <div className="relative">
                        <select 
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full h-[52px] bg-[#141414] border border-[#242424] rounded-[2px] px-5 font-inter font-light text-[16px] text-primary focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(200,169,110,0.08)] transition-all appearance-none"
                        >
                          <option value="Business Website">Business Website</option>
                          <option value="Portfolio">Portfolio</option>
                          <option value="Brand Site">Brand Site</option>
                          <option value="Landing Page">Landing Page</option>
                          <option value="Other">Other</option>
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-secondary text-[10px]">▼</div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label htmlFor="budgetRange" className="font-inter text-[13px] text-[#8A8480]">Budget Range</label>
                      <div className="relative">
                        <select 
                          id="budgetRange"
                          name="budgetRange"
                          value={formData.budgetRange}
                          onChange={handleChange}
                          className="w-full h-[52px] bg-[#141414] border border-[#242424] rounded-[2px] px-5 font-inter font-light text-[16px] text-primary focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(200,169,110,0.08)] transition-all appearance-none"
                        >
                          <option value="Under $500">Under $500</option>
                          <option value="$500 — $1,000">$500 — $1,000</option>
                          <option value="$1,000 — $2,500">$1,000 — $2,500</option>
                          <option value="$2,500+">$2,500+</option>
                          <option value="Prefer to discuss">Prefer to discuss</option>
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-secondary text-[10px]">▼</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-inter text-[13px] text-[#8A8480]">Tell me about your project</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-[#141414] border border-[#242424] rounded-[2px] p-5 font-inter font-light text-[16px] text-primary placeholder:text-[#383430] focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(200,169,110,0.08)] transition-all resize-none"
                      placeholder="Project details, goals, timeline..."
                      required
                    />
                  </div>

                  {errorMsg && (
                    <div className="font-inter font-light text-[13px] text-[#FF6B6B] bg-[#FF6B6B]/5 border border-[#FF6B6B]/20 p-4 rounded-[2px] text-center">
                      {errorMsg}
                    </div>
                  )}

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-[60px] mt-2 bg-accent text-[#080808] font-inter font-semibold text-[13px] tracking-[0.1em] uppercase rounded-[2px] hover:bg-accent-light hover:scale-[0.99] transition-all duration-300 disabled:opacity-70 disabled:hover:scale-100"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>

                  <div className="mt-4 text-center">
                    <span className="font-inter font-light text-[14px] text-tertiary">
                      Prefer a direct email? Reach me at{" "}
                    </span>
                    <a href="mailto:heyaaryanbuilds@gmail.com" className="font-inter text-[14px] text-secondary hover:text-accent transition-colors">
                      heyaaryanbuilds@gmail.com
                    </a>
                  </div>

                </form>
              )}
            </CinematicReveal>
          </div>

        </div>
      </div>
    </div>
  );
}
