"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { CTA_CONTENT, WHATSAPP_URL } from "@/lib/constants";

export function CtaSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contato" className="bg-dark-brand py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_30%_50%,rgba(0,135,205,0.1),transparent),radial-gradient(ellipse_40%_60%_at_80%_50%,rgba(0,180,216,0.06),transparent)]" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-[700px] mx-auto"
        >
          <h2 className="font-display text-[clamp(2rem,3.5vw,2.8rem)] font-extrabold text-white mb-4 tracking-[-0.02em]">
            {CTA_CONTENT.title}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              {CTA_CONTENT.titleHighlight}
            </span>
            {CTA_CONTENT.titleEnd}
          </h2>

          <p className="text-white/60 text-[1.05rem] mb-9 leading-relaxed">
            {CTA_CONTENT.description}
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2.5 bg-blue-brand text-white px-8 py-3.5 rounded-[10px] font-display font-semibold text-[0.95rem] transition-all duration-300 shadow-[0_4px_24px_rgba(0,135,205,0.35)] hover:bg-blue-dark hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,135,205,0.45)]"
            >
              {CTA_CONTENT.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-whatsapp text-white px-8 py-3.5 rounded-[10px] font-display font-semibold text-[0.95rem] transition-all duration-300 shadow-[0_4px_24px_rgba(37,211,102,0.3)] hover:bg-whatsapp-dark hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(37,211,102,0.4)]"
            >
              <MessageCircle className="w-4 h-4" />
              {CTA_CONTENT.ctaWhatsapp}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
