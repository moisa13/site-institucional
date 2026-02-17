import type { Metadata } from "next";
import {
  Target,
  Shield,
  Lightbulb,
  Handshake,
  ArrowRight,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_NAME,
  COMPANY_HISTORY,
  COMPANY_VALUES,
  STATS,
} from "@/lib/constants";
import Link from "next/link";
import { createBreadcrumbJsonLd } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a empresa. Desenvolvimento web, mobile e consultoria. Nossa história, equipe e valores.",
  alternates: {
    canonical: "/sobre",
  },
  openGraph: {
    title: `Sobre | ${SITE_NAME}`,
    description:
      "Conheça a empresa. Desenvolvimento web, mobile e consultoria.",
  },
};

const valueIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Target,
  Shield,
  Lightbulb,
  Handshake,
};

export default function SobrePage() {
  return (
    <>
      <section className="bg-dark-brand pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(0,135,205,0.1)_0%,transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/40">
              <li>
                <Link href="/" className="hover:text-blue-brand transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-white/80">Sobre</li>
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-white leading-tight tracking-[-0.02em] mb-4">
            Sobre a{" "}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              {SITE_NAME}
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-[600px] mx-auto leading-relaxed">
            Tecnologia com propósito. Resultados com compromisso.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-display font-semibold text-[0.8rem] uppercase tracking-[0.1em] text-blue-brand mb-4">
                <span className="w-6 h-0.5 bg-blue-brand" />
                Quem somos
              </div>
              <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-dark-brand leading-tight mb-6 tracking-[-0.02em]">
                {COMPANY_HISTORY.title}
              </h2>
              <p className="text-text-light text-[1.05rem] leading-relaxed mb-8">
                {COMPANY_HISTORY.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-blue-light rounded-2xl p-6">
                  <h3 className="font-display font-bold text-dark-brand mb-2">
                    Missão
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {COMPANY_HISTORY.mission}
                  </p>
                </div>
                <div className="bg-blue-light rounded-2xl p-6">
                  <h3 className="font-display font-bold text-dark-brand mb-2">
                    Visão
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {COMPANY_HISTORY.vision}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F5F6F8] rounded-[20px] p-10">
              <div className="grid grid-cols-2 gap-8 text-center">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-3xl font-extrabold text-dark-brand mb-1">
                      {stat.value}
                      <span className="text-blue-brand">{stat.suffix}</span>
                    </div>
                    <div className="text-text-light text-sm font-display">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F5F6F8]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 font-display font-semibold text-[0.8rem] uppercase tracking-[0.1em] text-blue-brand mb-4">
              <span className="w-6 h-0.5 bg-blue-brand" />
              Nossos Valores
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-dark-brand leading-tight tracking-[-0.02em]">
              O que nos guia
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {COMPANY_VALUES.map((value) => {
              const Icon = valueIconMap[value.icon];
              return (
                <div
                  key={value.title}
                  className="bg-white border border-gray-mid rounded-[20px] p-8 transition-all duration-300 hover:border-blue-brand/20 hover:shadow-[0_12px_48px_rgba(0,0,0,0.1)] hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center text-blue-brand mb-5">
                    {Icon && <Icon className="w-5 h-5" />}
                  </div>
                  <h3 className="font-display font-bold text-dark-brand mb-2">
                    {value.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-dark-brand py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(0,135,205,0.08),transparent)]" />
        <div className="relative z-10 mx-auto max-w-[700px] px-6 text-center">
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-white mb-4 tracking-[-0.02em]">
            Quer fazer parte da nossa{" "}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              história
            </span>
            ?
          </h2>
          <p className="text-white/60 text-[1.05rem] mb-8 leading-relaxed">
            Vamos construir algo incrível juntos.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 bg-blue-brand text-white px-8 py-3.5 rounded-[10px] font-display font-semibold text-[0.95rem] transition-all duration-300 shadow-[0_4px_24px_rgba(0,135,205,0.35)] hover:bg-blue-dark hover:-translate-y-0.5"
            >
              Fale Conosco <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        data={createBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Sobre", href: "/sobre" },
        ])}
      />
    </>
  );
}
