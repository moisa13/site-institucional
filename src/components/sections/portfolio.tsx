"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Building2,
  ExternalLink,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { PORTFOLIO_CASES } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
};

export function Portfolio() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="portfolio" className="py-24 bg-[#F5F6F8]">
      <div className="mx-auto max-w-[1200px] px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 font-display font-semibold text-[0.8rem] uppercase tracking-[0.1em] text-blue-brand mb-4">
            <span className="w-6 h-0.5 bg-blue-brand" />
            Portfólio
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold text-dark-brand leading-tight mb-4 tracking-[-0.02em]">
            Projetos que geram
            <br />
            resultados concretos
          </h2>
          <p className="text-[1.05rem] text-text-light max-w-[600px] mx-auto leading-relaxed">
            Conheça alguns dos projetos que desenvolvemos e os resultados
            alcançados por nossos clientes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_CASES.map((project, i) => {
            const Icon = iconMap[project.icon];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.15,
                  ease: "easeOut" as const,
                }}
                className="group bg-white rounded-[20px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_48px_rgba(0,0,0,0.1)]"
              >
                <div className="relative h-60 overflow-hidden">
                  <div
                    className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={120}
                        height={120}
                        className="object-contain drop-shadow-lg"
                      />
                    ) : (
                      Icon && <Icon className="w-12 h-12 text-white/40" />
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 flex gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[0.72rem] font-display font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-[1.2rem] font-bold text-dark-brand mb-2">
                    {project.title}
                  </h3>
                  <p className="text-text-light text-[0.9rem] leading-relaxed">
                    {project.description}
                  </p>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-display font-semibold text-[0.88rem] text-blue-brand mt-4 transition-all duration-300 hover:gap-3"
                    >
                      Visitar projeto <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
