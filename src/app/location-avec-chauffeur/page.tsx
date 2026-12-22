import type { Metadata } from "next";
import Image from "next/image";
import { Car, Clock, MapPin, ShieldCheck, Tag, UserCheck } from "lucide-react";

import {
  Accent,
  FinalCta,
  LandingFaq,
  LandingHero,
  LandingShell,
  SectionTitle,
  TrustStrip,
  WhatsAppButton,
  cancelFaq,
  container,
  paymentFaq,
  sectionPadding,
} from "@/components/landing";
import jaguar from "@/images/jaguar-2.jpg";
import minibus from "@/images/minibus-exterior-front.webp";
import van from "@/images/van-carnival-1.webp";

const title = "Location de voiture avec chauffeur au Sénégal | SenegalDrive";
const description =
  "SUV, van ou minibus climatisé avec chauffeur à Dakar et partout au Sénégal. À partir de 40 000 FCFA selon le véhicule et la destination. Réservation sur WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/location-avec-chauffeur" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "SenegalDrive",
    url: "/location-avec-chauffeur",
    title,
    description,
    images: "/opengraph-image",
  },
  twitter: { card: "summary_large_image", title, description, images: "/opengraph-image" },
};

const PRICE = "40 000 FCFA";

const priceFactors = [
  { icon: Car, title: "Le véhicule", text: "SUV, van ou minibus." },
  { icon: MapPin, title: "La destination", text: "Dakar, Saly, Saint-Louis ou ailleurs au Sénégal." },
  { icon: Clock, title: "La durée", text: "Quelques heures, une journée ou plusieurs jours." },
];

const vehicles = [
  {
    name: "SUV",
    text: "Idéal en ville comme sur la route.",
    cta: "Réserver le SUV",
    image: jaguar,
    alt: "SUV Jaguar F-Pace bleu nuit au coucher du soleil à Dakar",
    position: "object-[center_45%]",
  },
  {
    name: "Van",
    text: "En famille ou en équipe, avec les bagages.",
    cta: "Réserver le van",
    image: van,
    alt: "Van Kia Carnival noir avec chauffeur au Sénégal",
    position: "object-[center_62%]",
  },
  {
    name: "Minibus",
    text: "Pour les groupes et les événements.",
    cta: "Réserver le minibus",
    image: minibus,
    alt: "Minibus blanc et argent avec chauffeur",
    // Léger zoom depuis le haut : masque le bandeau de l'appareil en bas de la photo.
    position: "origin-top scale-[1.14] object-top",
  },
];

export default function LocationAvecChauffeur() {
  return (
    <LandingShell>
      <LandingHero
        eyebrow="Location avec chauffeur · Sénégal"
        title={
          <>
            Votre voiture avec chauffeur, <Accent>à la journée</Accent>.
          </>
        }
        text="SUV, van ou minibus climatisé. Un chauffeur dédié vous conduit, vous attend et repart avec vous."
        price={PRICE}
        priceNote="selon le véhicule et la destination"
      />

      <TrustStrip
        items={[
          { icon: UserCheck, title: "Chauffeur à disposition", text: "Discret, ponctuel, bilingue." },
          { icon: Car, title: "Véhicule climatisé", text: "SUV, van ou minibus." },
          { icon: Tag, title: "Prix annoncé à l'avance", text: "Vous le connaissez avant de réserver." },
          { icon: ShieldCheck, title: "Sans engagement", text: "Annulation gratuite jusqu'à 12 h avant." },
        ]}
      />

      {/* Prix */}
      <section className={`bg-ink ${sectionPadding}`}>
        <div className={`${container} grid items-center gap-x-[clamp(32px,6vw,88px)] gap-y-9 md:grid-cols-2`}>
          <div>
            <SectionTitle className="mb-5.5">Un prix adapté à votre besoin.</SectionTitle>
            <p className="mb-4 flex flex-wrap items-baseline gap-x-3">
              <span className="text-[17px] text-mist">À partir de</span>
              <span className="font-display text-[clamp(38px,4.6vw,56px)] leading-[1.1] font-semibold whitespace-nowrap text-gold">
                {PRICE}
              </span>
            </p>
            <p className="mb-7 max-w-[460px] text-[17px] leading-relaxed text-mist">
              Voiture et chauffeur à votre disposition. Le carburant et le péage restent à votre charge.
            </p>
            <WhatsAppButton>Demander mon prix</WhatsAppButton>
          </div>
          <div className="rounded-[20px] border border-white/12 bg-ink-900 px-[clamp(20px,2.4vw,30px)] py-2.5">
            <h3 className="py-4.5 font-display text-xl font-medium">Votre prix dépend de</h3>
            <ul>
              {priceFactors.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-4 border-t border-white/10 py-4.5">
                  <Icon className="size-6 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="mb-0.5 text-[17px] font-semibold">{title}</p>
                    <p className="text-mist">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Véhicules */}
      <section className={`bg-cream text-ink ${sectionPadding}`}>
        <div className={container}>
          <SectionTitle className="mb-8">Le véhicule adapté à votre groupe.</SectionTitle>
          <div className="grid gap-5.5 md:grid-cols-3">
            {vehicles.map((vehicle) => (
              <article
                key={vehicle.name}
                className="grid grid-cols-[132px_minmax(0,1fr)] overflow-hidden rounded-[20px] border border-ink/8 bg-white md:flex md:flex-col"
              >
                <div className="relative overflow-hidden md:aspect-4/3">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 300px"
                    className={`object-cover ${vehicle.position}`}
                  />
                </div>
                <div className="flex grow flex-col px-5.5 pt-5 pb-6">
                  <h3 className="mb-1.5 font-display text-[22px] font-medium">{vehicle.name}</h3>
                  <p className="mb-4 text-stone">{vehicle.text}</p>
                  <WhatsAppButton size="sm" className="mt-auto w-full">
                    {vehicle.cta}
                  </WhatsAppButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LandingFaq
        items={[
          {
            question: "Le carburant et le péage sont-ils inclus ?",
            answer:
              "Non. Le tarif comprend la voiture et le chauffeur. Le carburant et le péage sont à votre charge.",
          },
          {
            question: "Puis-je sortir de Dakar ?",
            answer:
              "Oui, partout au Sénégal : Saly, Saint-Louis, Sine Saloum, Touba. Dites-nous votre itinéraire, nous vous donnons votre prix.",
          },
          paymentFaq,
          cancelFaq,
        ]}
      />

      <FinalCta
        title="Quel jour avez-vous besoin d'un chauffeur ?"
        text="Envoyez la date, la destination et le nombre de passagers. Vous recevez votre prix sous 15 minutes."
      />
    </LandingShell>
  );
}
