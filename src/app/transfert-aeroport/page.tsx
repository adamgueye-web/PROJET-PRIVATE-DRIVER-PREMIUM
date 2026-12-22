import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Clock, PlaneLanding, Tag, UserCheck } from "lucide-react";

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
import van from "@/images/van-carnival-1.webp";
import { defaultWaLink } from "@/lib/whatsapp";

const title = "Transfert aéroport AIBD, Dakar et régions | SenegalDrive";
const description =
  "Votre chauffeur vous attend à l'aéroport de Dakar (AIBD). Vol suivi en direct, 60 min d'attente incluses, prix fixe dès 35 000 FCFA. Réservation sur WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/transfert-aeroport" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "SenegalDrive",
    url: "/transfert-aeroport",
    title,
    description,
    images: "/opengraph-image",
  },
  twitter: { card: "summary_large_image", title, description, images: "/opengraph-image" },
};

const AIRPORT_PRICE = "35 000 FCFA";

const routes = [
  { name: "AIBD → Dakar", detail: "Plateau, Almadies, Ngor · environ 1 h 10", price: AIRPORT_PRICE },
  { name: "AIBD → Saly / Mbour", detail: "Environ 1 h", price: "45 000 FCFA" },
  { name: "Dakar → Saint-Louis", detail: "Environ 4 h", price: "110 000 FCFA" },
  { name: "Dakar → Lac Rose", detail: "Aller-retour et attente, demi-journée", price: "40 000 FCFA" },
  { name: "Autre destination", detail: "Touba, Sine Saloum, Somone…", price: null },
];

const steps = [
  { title: "Envoyez votre vol sur WhatsApp", text: "Réponse sous 15 minutes, avec un prix fixe." },
  { title: "Recevez le contact du chauffeur", text: "Il vous est partagé la veille de l'arrivée." },
  { title: "Retrouvez votre nom à la sortie", text: "SUV, van ou minibus climatisé, selon votre groupe." },
];

export default function TransfertAeroport() {
  return (
    <LandingShell>
      <LandingHero
        eyebrow="Transfert aéroport AIBD · Dakar"
        title={
          <>
            Votre chauffeur vous <Accent>attend</Accent> à l&apos;aéroport.
          </>
        }
        text="Accueil avec pancarte, aide aux bagages, trajet direct jusqu'à votre porte. De jour comme de nuit."
        price={AIRPORT_PRICE}
        priceNote="de l'AIBD à Dakar"
      />

      <TrustStrip
        items={[
          { icon: PlaneLanding, title: "Vol suivi en direct", text: "Votre avion a du retard ? On s'adapte." },
          { icon: Clock, title: "60 min d'attente incluses", text: "Après l'atterrissage, sans supplément." },
          { icon: Tag, title: "Prix fixe", text: "Ni majoration de nuit, ni frais de bagages." },
          { icon: UserCheck, title: "Accueil à votre nom", text: "Chauffeur ponctuel et bilingue." },
        ]}
      />

      {/* Tarifs par trajet : chaque ligne ouvre WhatsApp */}
      <section className={`bg-ink ${sectionPadding}`}>
        <div className="mx-auto w-full max-w-[980px] px-6">
          <SectionTitle className="mb-3">Votre trajet, votre prix.</SectionTitle>
          <p className="mb-7 text-[17px] leading-relaxed text-mist">Chauffeur, carburant, péage et attente inclus.</p>
          <ul className="divide-y divide-white/10 overflow-hidden rounded-[20px] border border-white/12 bg-ink-900">
            {routes.map((route) => (
              <li key={route.name}>
                <a
                  href={defaultWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-2 px-[clamp(18px,2.4vw,28px)] py-4.5 transition hover:bg-white/4 md:flex-row md:items-center md:justify-between md:gap-4"
                >
                  <span>
                    <span className="block font-display text-[clamp(17px,1.7vw,20px)] leading-[1.3] font-medium">
                      {route.name}
                    </span>
                    <span className="mt-1 block text-sm text-mist">{route.detail}</span>
                  </span>
                  <span className="flex items-center justify-between gap-3.5 text-gold">
                    <span className="text-[clamp(17px,1.8vw,21px)] font-semibold whitespace-nowrap tabular-nums">
                      {route.price ? (
                        <>
                          <span className="text-sm font-normal text-mist">dès </span>
                          {route.price}
                        </>
                      ) : (
                        "Sur devis"
                      )}
                    </span>
                    <ArrowRight className="size-4.5 shrink-0" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex justify-center">
            <WhatsAppButton>Réserver mon transfert</WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Déroulé de l'arrivée */}
      <section className={`bg-cream text-ink ${sectionPadding}`}>
        <div className={`${container} grid items-center gap-x-[clamp(32px,6vw,80px)] gap-y-9 md:grid-cols-2`}>
          <div className="relative aspect-5/4 overflow-hidden rounded-[20px]">
            <Image
              src={van}
              alt="Van Kia Carnival noir de SenegalDrive"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_62%]"
            />
          </div>
          <div>
            <SectionTitle className="mb-7">Vous atterrissez, on s&apos;occupe du reste.</SectionTitle>
            <ol className="mb-7.5 grid gap-5.5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4.5">
                  <span className="grid size-10 flex-none place-items-center rounded-full border border-ink/16 text-[15px] font-semibold text-terracotta">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 pt-1.5 font-display text-xl font-medium">{step.title}</h3>
                    <p className="text-stone">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <WhatsAppButton>Réserver sur WhatsApp</WhatsAppButton>
          </div>
        </div>
      </section>

      <LandingFaq
        items={[
          {
            question: "Que se passe-t-il si mon vol a du retard ?",
            answer:
              "Nous suivons votre vol en temps réel et ajustons l'heure du chauffeur. 60 minutes d'attente sont incluses après l'atterrissage.",
          },
          {
            question: "Combien de valises puis-je emporter ?",
            answer:
              "Indiquez-nous vos bagages à la réservation : nous vous proposons le véhicule adapté, sans supplément.",
          },
          paymentFaq,
          cancelFaq,
        ]}
      />

      <FinalCta
        title="Quand arrivez-vous ?"
        text="Envoyez votre numéro de vol, votre destination et le nombre de passagers. Vous recevez un prix fixe sous 15 minutes."
      />
    </LandingShell>
  );
}
