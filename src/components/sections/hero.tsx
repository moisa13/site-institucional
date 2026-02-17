"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, PlayCircle, Zap, Code, CheckCircle, Rocket } from "lucide-react";
import { HERO_CONTENT } from "@/lib/constants";

const floatingItems = [
  {
    icon: Code,
    label: "Deploy realizado",
    position: "top-[10%] right-[-20px]",
    iconBg: "bg-blue-brand/15",
    iconColor: "text-blue-brand",
    delay: 0,
  },
  {
    icon: CheckCircle,
    label: "99.9% Uptime",
    position: "bottom-[20%] left-[-30px]",
    iconBg: "bg-[rgba(40,200,64,0.15)]",
    iconColor: "text-[#28C840]",
    delay: 1.5,
  },
  {
    icon: Rocket,
    label: "Performance A+",
    position: "bottom-[5%] right-[10%]",
    iconBg: "bg-[rgba(255,189,46,0.15)]",
    iconColor: "text-[#FFBD2E]",
    delay: 3,
  },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-dark-brand overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(0,135,205,0.12)_0%,transparent_60%),radial-gradient(ellipse_50%_50%_at_20%_80%,rgba(0,135,205,0.06)_0%,transparent_50%)]" />

      <div
        className="absolute inset-[-50%] opacity-[0.03] pointer-events-none animate-[grain_4s_steps(6)_infinite]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,135,205,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,135,205,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 70% 70% at 60% 50%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 60% 50%, black 20%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 bg-blue-brand/10 border border-blue-brand/20 px-4 py-1.5 rounded-full text-[0.82rem] text-blue-brand font-medium font-display mb-6">
            <Zap className="w-3.5 h-3.5" />
            {HERO_CONTENT.badge}
          </div>

          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.6rem)] font-extrabold text-white leading-[1.15] mb-5 tracking-[-0.02em]">
            {HERO_CONTENT.title}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              {HERO_CONTENT.titleHighlight}
            </span>
            {HERO_CONTENT.titleEnd}
          </h1>

          <p className="text-[1.1rem] text-white/60 max-w-[520px] mb-9 leading-relaxed mx-auto lg:mx-0">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="flex gap-4 items-center flex-wrap justify-center lg:justify-start">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2.5 bg-blue-brand text-white px-8 py-3.5 rounded-[10px] font-display font-semibold text-[0.95rem] transition-all duration-300 shadow-[0_4px_24px_rgba(0,135,205,0.35)] hover:bg-blue-dark hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,135,205,0.45)]"
            >
              {HERO_CONTENT.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2.5 text-white/80 px-7 py-3.5 rounded-[10px] font-display font-medium text-[0.95rem] transition-all duration-300 border border-white/15 hover:border-blue-brand hover:text-blue-brand hover:bg-blue-brand/5"
            >
              <PlayCircle className="w-4 h-4" />
              {HERO_CONTENT.ctaSecondary}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="relative hidden lg:flex justify-center items-center"
        >
          <div className="bg-dark-soft border border-white/6 rounded-[20px] p-8 w-full max-w-[480px] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-brand via-[#00B4D8] to-blue-brand" />

            <div className="flex gap-2 mb-5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>

            <div className="font-mono text-[0.85rem] leading-8">
              <div><span className="text-[#6A737D]">{"// Seu próximo projeto começa aqui"}</span></div>
              <div><span className="text-[#F97583]">const</span> <span className="text-[#79B8FF]">projeto</span> <span className="text-[#E1E4E8]">= {"{"}</span></div>
              <div>&nbsp;&nbsp;<span className="text-[#79B8FF]">cliente</span><span className="text-[#E1E4E8]">:</span> <span className="text-[#9ECBFF]">&quot;Seu Negócio&quot;</span><span className="text-[#E1E4E8]">,</span></div>
              <div>&nbsp;&nbsp;<span className="text-[#79B8FF]">tipo</span><span className="text-[#E1E4E8]">:</span> <span className="text-[#9ECBFF]">&quot;web | mobile | consultoria&quot;</span><span className="text-[#E1E4E8]">,</span></div>
              <div>&nbsp;&nbsp;<span className="text-[#79B8FF]">resultado</span><span className="text-[#E1E4E8]">:</span> <span className="text-[#9ECBFF]">&quot;sucesso&quot;</span></div>
              <div><span className="text-[#E1E4E8]">{"};"}</span></div>
              <div><span className="text-[#B392F0]">matech</span><span className="text-[#E1E4E8]">.</span><span className="text-[#B392F0]">desenvolver</span><span className="text-[#E1E4E8]">(</span><span className="text-[#79B8FF]">projeto</span><span className="text-[#E1E4E8]">);</span></div>
            </div>
          </div>

          {floatingItems.map((item) => (
            <div
              key={item.label}
              className={`absolute ${item.position} bg-dark-card border border-white/6 rounded-xl px-4 py-3 flex items-center gap-2.5 text-[0.82rem] text-white/80 font-display font-medium shadow-[0_8px_32px_rgba(0,0,0,0.3)]`}
              style={{
                animation: `float 4s ease-in-out infinite ${item.delay}s`,
              }}
            >
              <div className={`w-9 h-9 rounded-lg ${item.iconBg} flex items-center justify-center`}>
                <item.icon className={`w-4 h-4 ${item.iconColor}`} />
              </div>
              {item.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
