"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, MapPin, Globe, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    budget: "$10k - $25k",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const budgets = [
    "$10k - $25k",
    "$25k - $50k",
    "$50k - $100k",
    "$100k+",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const selectBudget = (budget: string) => {
    setFormState((prev) => ({ ...prev, budget }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Trigger canvas confetti celebration
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#6D28FF", "#A855F7", "#ffffff"],
    });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#050505] overflow-hidden">
      {/* Massive bottom glow for cinematic footer transition */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[35vw] ambient-glow-purple opacity-30 pointer-events-none rounded-full" />
      <div className="absolute top-1/4 right-1/4 w-[30vw] h-[30vw] ambient-glow-violet opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Info Card */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full min-h-[500px]">
            <div>
              <span className="font-space text-xs md:text-sm tracking-[0.6em] text-[#6D28FF] uppercase font-bold mb-4 block">
                Initiate Contact
              </span>
              <h2 className="font-sora text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white uppercase leading-tight mb-8">
                Let's Scale <br />
                Your Brand.
              </h2>
              <p className="font-inter text-base text-white/50 leading-relaxed font-light mb-12 max-w-md">
                Have a project in mind or looking to audit your existing digital acquisition channels? Connect with our growth team to architect a bespoke strategy.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6 mb-12">
              <a
                href="mailto:hello@elevatehorizon.com"
                className="flex items-center gap-4 group cursor-pointer w-max"
                data-cursor="EMAIL"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:text-[#A855F7] group-hover:border-[#A855F7]/30 transition-all duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-space text-[9px] tracking-widest text-white/30 uppercase font-semibold block mb-0.5">
                    Direct Wire
                  </span>
                  <span className="font-inter text-sm text-white/80 group-hover:text-[#A855F7] transition-colors duration-300">
                    hello@elevatehorizon.com
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 w-max">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-space text-[9px] tracking-widest text-white/30 uppercase font-semibold block mb-0.5">
                    Operational Base
                  </span>
                  <span className="font-inter text-sm text-white/80">
                    San Francisco, California
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 w-max">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-space text-[9px] tracking-widest text-white/30 uppercase font-semibold block mb-0.5">
                    Standard Time
                  </span>
                  <span className="font-inter text-sm text-white/80">
                    Pacific Standard Time (PST)
                  </span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                {
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  ),
                  link: "#",
                },
                {
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                  link: "#",
                },
                {
                  icon: (
                    <svg
                      className="w-4 h-4 stroke-current fill-none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                  link: "#",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="w-10 h-10 rounded-xl bg-[#0B0B0B] border border-white/5 flex items-center justify-center text-white/50 hover:text-[#A855F7] hover:border-[#A855F7]/30 transition-all duration-300"
                  data-magnetic
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Luxury Form */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-card p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl relative">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Name Input */}
                      <div className="relative group">
                        <input
                          type="text"
                          name="name"
                          id="name"
                          required
                          value={formState.name}
                          onChange={handleInputChange}
                          className="peer w-full bg-transparent border-b border-white/10 py-3 text-sm text-white outline-none focus:border-[#A855F7] transition-colors duration-300"
                          placeholder=" "
                        />
                        <label
                          htmlFor="name"
                          className="absolute left-0 top-3 text-sm text-white/30 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#A855F7] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
                        >
                          Your Name
                        </label>
                      </div>

                      {/* Email Input */}
                      <div className="relative group">
                        <input
                          type="email"
                          name="email"
                          id="email"
                          required
                          value={formState.email}
                          onChange={handleInputChange}
                          className="peer w-full bg-transparent border-b border-white/10 py-3 text-sm text-white outline-none focus:border-[#A855F7] transition-colors duration-300"
                          placeholder=" "
                        />
                        <label
                          htmlFor="email"
                          className="absolute left-0 top-3 text-sm text-white/30 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#A855F7] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
                        >
                          Email Address
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Company Input */}
                      <div className="relative group">
                        <input
                          type="text"
                          name="company"
                          id="company"
                          value={formState.company}
                          onChange={handleInputChange}
                          className="peer w-full bg-transparent border-b border-white/10 py-3 text-sm text-white outline-none focus:border-[#A855F7] transition-colors duration-300"
                          placeholder=" "
                        />
                        <label
                          htmlFor="company"
                          className="absolute left-0 top-3 text-sm text-white/30 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#A855F7] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
                        >
                          Company Name (Optional)
                        </label>
                      </div>

                      {/* Project Budget Radio Selector */}
                      <div className="flex flex-col">
                        <span className="font-space text-[9px] tracking-widest text-white/30 uppercase font-semibold mb-3">
                          Project Budget Range
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {budgets.map((budget, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() => selectBudget(budget)}
                              className={`px-3 py-1.5 rounded-full border text-[10px] tracking-wider font-space uppercase transition-all duration-300 ${
                                formState.budget === budget
                                  ? "border-[#A855F7] bg-[#A855F7]/10 text-white shadow-[0_0_8px_rgba(168,85,247,0.2)]"
                                  : "border-white/10 bg-transparent text-white/50 hover:text-white hover:border-white/20"
                              }`}
                            >
                              {budget}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Message Input */}
                    <div className="relative group">
                      <textarea
                        name="message"
                        id="message"
                        required
                        rows={4}
                        value={formState.message}
                        onChange={handleInputChange}
                        className="peer w-full bg-transparent border-b border-white/10 py-3 text-sm text-white outline-none focus:border-[#A855F7] transition-colors duration-300 resize-none"
                        placeholder=" "
                      />
                      <label
                        htmlFor="message"
                        className="absolute left-0 top-3 text-sm text-white/30 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#A855F7] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
                      >
                        Project Scope & Message
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-premium w-full py-4 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 group disabled:opacity-50"
                      data-cursor="SEND"
                    >
                      {isSubmitting ? (
                        <span>Deploying Signals...</span>
                      ) : (
                        <>
                          <span>Transmit Request</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/30 flex items-center justify-center text-[#A855F7] mb-6 animate-pulse">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-sora text-2xl font-bold tracking-tight text-white uppercase mb-4">
                      Signals Deployed
                    </h3>
                    <p className="font-inter text-sm text-white/50 leading-relaxed font-light max-w-sm mb-8">
                      Your transmission was successfully digitized. A lead growth strategist will review your parameters and establish a wire hook within 24 operational hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-white/10 hover:border-white/20 text-xs font-space tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-300"
                    >
                      Send Another Signal
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
