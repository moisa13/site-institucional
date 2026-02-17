import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Portfolio } from "@/components/sections/portfolio";
import { Stats } from "@/components/sections/stats";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/seo/json-ld";
import { createWebSiteJsonLd } from "@/lib/metadata";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <Stats />
      <CtaSection />
      <JsonLd data={createWebSiteJsonLd()} />
    </>
  );
}
