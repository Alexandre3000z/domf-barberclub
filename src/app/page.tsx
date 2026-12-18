import { Booking } from "@/components/Booking";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ServicesMenu } from "@/components/ServicesMenu";
import { SiteHeader } from "@/components/SiteHeader";
import { Visit } from "@/components/Visit";
import {
  galleryItems,
  serviceCategories,
  site,
  type ServiceCategory,
} from "@/data/site";

const serviceOffers = serviceCategories.flatMap((category: ServiceCategory) =>
  category.services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      serviceType: category.name,
    },
  })),
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: site.name,
  description:
    "Barbearia premium em Fortaleza com corte, barba, barboterapia, coloração, cuidados capilares e estética facial. Agendamento online com hora marcada.",
  telephone: "+55 85 99638-4896",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Cônego Braveza, 526",
    addressLocality: "Fortaleza",
    addressRegion: "CE",
    postalCode: "60822-815",
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "City",
    name: "Fortaleza",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [site.instagramUrl],
  hasMap: site.mapsUrl,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços Dom F Barber Club",
    itemListElement: serviceOffers,
  },
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Experience />

        <section id="servicos" className="section services texture" aria-labelledby="servicos-title">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div>
                <p className="eyebrow">Serviços &amp; cuidados</p>
                <h2 id="servicos-title" className="display">
                  Escolha o seu <em>ritual.</em>
                </h2>
              </div>
              <p className="section-head__lead">
                Do corte clássico à barboterapia, cada serviço tem duração definida. Pode
                combinar mais de um — o app calcula os horários pela soma do tempo.
              </p>
            </div>

            <ServicesMenu categories={serviceCategories} bookingUrl={site.bookingUrl} />
          </div>
        </section>

        <section id="galeria" className="section gallery" aria-labelledby="galeria-title">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div>
                <p className="eyebrow">Direto do clube</p>
                <h2 id="galeria-title" className="display">
                  O clima do <em>clube.</em>
                </h2>
              </div>
              <p className="section-head__lead">
                Cadeiras, espelhos e iluminação âmbar para você desacelerar. Toque em uma foto
                para ampliar e conheça o dia a dia da Dom F no Instagram.
              </p>
            </div>

            <Gallery
              items={galleryItems}
              instagramUrl={site.instagramUrl}
              instagramHandle={site.instagramHandle}
            />
          </div>
        </section>

        <Booking />
        <Visit />
      </main>

      <Footer />
      <MobileActionBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
