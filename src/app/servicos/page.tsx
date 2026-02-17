import type { Metadata } from "next";
import {
  Monitor,
  Smartphone,
  Users,
  UserPlus,
  Palette,
  Cloud,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { SERVICES_DETAIL, FAQS, SITE_NAME, WHATSAPP_URL } from "@/lib/constants";
import Link from "next/link";
import {
  createBreadcrumbJsonLd,
  createServiceJsonLd,
  createFaqJsonLd,
} from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Desenvolvimento web, mobile e consultoria. Sites, apps, plataformas SaaS e outsourcing de desenvolvedores.",
  alternates: {
    canonical: "/servicos",
  },
  openGraph: {
    title: `Serviços | ${SITE_NAME}`,
    description:
      "Desenvolvimento web, mobile e consultoria. Sites, apps, plataformas SaaS e outsourcing de desenvolvedores.",
  },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor,
  Smartphone,
  Users,
  UserPlus,
  Palette,
  Cloud,
};

export default function ServicosPage() {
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
              <li className="text-white/80">Serviços</li>
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-white leading-tight tracking-[-0.02em] mb-4">
            Nossos{" "}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              Serviços
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-[600px] mx-auto leading-relaxed">
            Soluções completas de tecnologia para empresas que querem crescer no
            digital.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="space-y-32">
            {SERVICES_DETAIL.map((service, idx) => {
              const Icon = iconMap[service.icon];
              const isReversed = idx % 2 !== 0;
              return (
                <div
                  key={service.title}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                    isReversed ? "lg:direction-rtl" : ""
                  }`}
                >
                  <div className={isReversed ? "lg:order-2" : ""}>
                    <div className="w-14 h-14 rounded-[14px] bg-blue-light flex items-center justify-center text-blue-brand mb-6">
                      {Icon && <Icon className="w-6 h-6" />}
                    </div>
                    <h2 className="font-display text-[clamp(1.6rem,2.5vw,2.2rem)] font-extrabold text-dark-brand leading-tight mb-4 tracking-[-0.02em]">
                      {service.title}
                    </h2>
                    <p className="text-text-light text-[1.05rem] leading-relaxed mb-6">
                      {service.longDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {service.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-blue-light text-blue-deeper font-display font-medium text-xs px-3 py-1"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Link
                      href="/contato"
                      className="inline-flex items-center gap-2 bg-blue-brand text-white px-6 py-3 rounded-[10px] font-display font-semibold text-[0.9rem] transition-all duration-300 shadow-[0_4px_16px_rgba(0,135,205,0.3)] hover:bg-blue-dark hover:-translate-y-0.5"
                    >
                      Solicitar Orçamento <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className={isReversed ? "lg:order-1" : ""}>
                    <div className="bg-[#F5F6F8] rounded-[20px] p-8">
                      <h3 className="font-display font-bold text-dark-brand text-lg mb-6">
                        Nosso Processo
                      </h3>
                      <div className="space-y-6">
                        {service.process.map((step) => (
                          <div key={step.step} className="flex gap-4">
                            <div className="shrink-0 w-10 h-10 rounded-full bg-blue-brand text-white flex items-center justify-center font-display font-bold text-sm">
                              {step.step}
                            </div>
                            <div>
                              <h4 className="font-display font-semibold text-dark-brand mb-1">
                                {step.title}
                              </h4>
                              <p className="text-text-light text-sm leading-relaxed">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F5F6F8]">
        <div className="mx-auto max-w-[800px] px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 font-display font-semibold text-[0.8rem] uppercase tracking-[0.1em] text-blue-brand mb-4">
              <span className="w-6 h-0.5 bg-blue-brand" />
              FAQ
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-dark-brand leading-tight tracking-[-0.02em]">
              Perguntas Frequentes
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white border border-gray-mid rounded-xl px-6 data-[state=open]:border-blue-brand/20 data-[state=open]:shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
              >
                <AccordionTrigger className="font-display font-semibold text-dark-brand text-[0.95rem] hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-text-light text-[0.92rem] leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-dark-brand py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(0,135,205,0.08),transparent)]" />
        <div className="relative z-10 mx-auto max-w-[700px] px-6 text-center">
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-white mb-4 tracking-[-0.02em]">
            Vamos conversar sobre seu{" "}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              projeto
            </span>
            ?
          </h2>
          <p className="text-white/60 text-[1.05rem] mb-8 leading-relaxed">
            Entre em contato e receba uma proposta personalizada sem compromisso.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 bg-blue-brand text-white px-8 py-3.5 rounded-[10px] font-display font-semibold text-[0.95rem] transition-all duration-300 shadow-[0_4px_24px_rgba(0,135,205,0.35)] hover:bg-blue-dark hover:-translate-y-0.5"
            >
              Fale Conosco <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp text-white px-8 py-3.5 rounded-[10px] font-display font-semibold text-[0.95rem] transition-all duration-300 shadow-[0_4px_24px_rgba(37,211,102,0.3)] hover:bg-whatsapp-dark hover:-translate-y-0.5"
            >
              <CheckCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <JsonLd
        data={createBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
        ])}
      />
      {SERVICES_DETAIL.map((s) => (
        <JsonLd
          key={s.title}
          data={createServiceJsonLd(s.title, s.longDescription)}
        />
      ))}
      <JsonLd data={createFaqJsonLd(FAQS)} />
    </>
  );
}
