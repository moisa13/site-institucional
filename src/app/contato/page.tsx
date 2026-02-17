import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import Link from "next/link";
import {
  SITE_NAME,
  CONTACT,
  WHATSAPP_URL,
} from "@/lib/constants";
import {
  createBreadcrumbJsonLd,
  createContactPointJsonLd,
} from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Matech Solutions. Solicite um orçamento para desenvolvimento web, mobile ou consultoria.",
  alternates: {
    canonical: "/contato",
  },
  openGraph: {
    title: `Contato | ${SITE_NAME}`,
    description:
      "Entre em contato com a Matech Solutions. Solicite um orçamento para desenvolvimento web, mobile ou consultoria.",
  },
};

export default function ContatoPage() {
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
              <li className="text-white/80">Contato</li>
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-white leading-tight tracking-[-0.02em] mb-4">
            Fale{" "}
            <span className="bg-gradient-to-br from-blue-brand to-[#00B4D8] bg-clip-text text-transparent">
              Conosco
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-[600px] mx-auto leading-relaxed">
            Estamos prontos para ouvir sobre seu projeto e apresentar a melhor
            solução.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-[600px] px-6">
          <div className="bg-[#F5F6F8] rounded-[20px] p-8 mb-8">
            <h2 className="font-display font-bold text-dark-brand text-lg mb-6">
              Informações de Contato
            </h2>
            <div className="space-y-5">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center text-blue-brand shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-dark-brand text-sm">
                    E-mail
                  </p>
                  <p className="text-text-light text-sm group-hover:text-blue-brand transition-colors">
                    {CONTACT.email}
                  </p>
                </div>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center text-blue-brand shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-dark-brand text-sm">
                    WhatsApp
                  </p>
                  <p className="text-text-light text-sm group-hover:text-blue-brand transition-colors">
                    {CONTACT.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center text-blue-brand shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-dark-brand text-sm">
                    Localização
                  </p>
                  <p className="text-text-light text-sm">
                    {CONTACT.city}, {CONTACT.state} — Brasil
                  </p>
                </div>
              </div>
            </div>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-whatsapp/10 border border-whatsapp/20 rounded-[20px] p-6 transition-all duration-300 hover:bg-whatsapp/15 hover:border-whatsapp/30"
          >
            <div className="w-12 h-12 rounded-full bg-whatsapp flex items-center justify-center text-white shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-dark-brand text-sm">
                Prefere WhatsApp?
              </p>
              <p className="text-text-light text-xs">
                Resposta rápida em horário comercial
              </p>
            </div>
          </a>
        </div>
      </section>

      <JsonLd
        data={createBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Contato", href: "/contato" },
        ])}
      />
      <JsonLd data={createContactPointJsonLd()} />
    </>
  );
}
