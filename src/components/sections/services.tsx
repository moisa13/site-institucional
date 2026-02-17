"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Users, UserPlus, Palette, Cloud, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor,
  Smartphone,
  Users,
  UserPlus,
  Palette,
  Cloud,
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="mx-auto max-w-[1200px] px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 font-display font-semibold text-[0.8rem] uppercase tracking-[0.1em] text-blue-brand mb-4">
            <span className="w-6 h-0.5 bg-blue-brand" />
            O que fazemos
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold text-dark-brand leading-tight mb-4 tracking-[-0.02em]">
            Soluções completas para
            <br />o seu negócio digital
          </h2>
          <p className="text-[1.05rem] text-text-light max-w-[600px] mx-auto leading-relaxed">
            Combinamos expertise técnica e visão estratégica para entregar
            projetos que geram resultados reais.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                className="group bg-white border border-gray-mid rounded-[20px] p-10 relative overflow-hidden transition-all duration-300 hover:border-blue-brand/20 hover:shadow-[0_12px_48px_rgba(0,0,0,0.1)] hover:-translate-y-1"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-brand scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />

                <div className="w-14 h-14 rounded-[14px] bg-blue-light flex items-center justify-center text-blue-brand mb-6 transition-all duration-300 group-hover:bg-blue-brand group-hover:text-white">
                  {Icon && <Icon className="w-6 h-6" />}
                </div>

                <h3 className="font-display text-[1.25rem] font-bold text-dark-brand mb-3">
                  {service.title}
                </h3>

                <p className="text-text-light text-[0.92rem] leading-relaxed mb-5">
                  {service.description}
                </p>

                <a
                  href={service.href}
                  className="inline-flex items-center gap-1.5 font-display font-semibold text-[0.88rem] text-blue-brand transition-all duration-300 hover:gap-3"
                >
                  Saiba mais <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
