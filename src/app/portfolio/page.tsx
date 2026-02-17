import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  ExternalLink,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { PORTFOLIO_CASES, SITE_NAME } from "@/lib/constants";
import Link from "next/link";
import { createBreadcrumbJsonLd } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Conheça nossos projetos de desenvolvimento web, mobile e consultoria. Cases de sucesso com resultados reais.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: `Portfólio | ${SITE_NAME}`,
    description:
      "Conheça nossos projetos de desenvolvimento web, mobile e consultoria. Cases de sucesso com resultados reais.",
  },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
};

export default function PortfolioPage() {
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
              <li className="text-white/80">Portfólio</li>
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-white leading-tight tracking-[-0.02em] mb-4">
            Nosso{" "}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              Portfólio
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-[600px] mx-auto leading-relaxed">
            Projetos reais que geraram resultados concretos para nossos clientes.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PORTFOLIO_CASES.map((project) => {
              const Icon = iconMap[project.icon];
              return (
                <div
                  key={project.title}
                  className="group bg-white rounded-[20px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-mid/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_48px_rgba(0,0,0,0.1)]"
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
            Quer um projeto como esses?
          </h2>
          <p className="text-white/60 text-[1.05rem] mb-8 leading-relaxed">
            Conte-nos sobre sua ideia e vamos transformar em realidade.
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 bg-blue-brand text-white px-8 py-3.5 rounded-[10px] font-display font-semibold text-[0.95rem] transition-all duration-300 shadow-[0_4px_24px_rgba(0,135,205,0.35)] hover:bg-blue-dark hover:-translate-y-0.5"
          >
            Iniciar Projeto
          </Link>
        </div>
      </section>

      <JsonLd
        data={createBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Portfólio", href: "/portfolio" },
        ])}
      />
    </>
  );
}
