import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { DomainOptions } from "@/components/sections/DomainOptions";
import { Faq } from "@/components/sections/Faq";
import { ContactCta } from "@/components/sections/ContactCta";
import { Footer } from "@/components/sections/Footer";
import { ULIN_CONFIG } from "@/lib/ulin-config";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: ULIN_CONFIG.brandName,
  description:
    "Digital Solutions Studio yang membantu UMKM dan bisnis lokal membangun website, aplikasi web, dan undangan online.",
  url: `${ULIN_CONFIG.siteUrl}/`,
  areaServed: {
    "@type": "City",
    name: "Banjarmasin",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main id="konten-utama">
        <Hero />
        <Services />
        <Pricing />
        <Process />
        <DomainOptions />
        <Faq />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
