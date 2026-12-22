// Blocs partagés par les pages d'atterrissage des campagnes (location, transferts).
import type { ReactNode } from "react";
import Image, { getImageProps } from "next/image";
import { Check, MessageCircle, Plus, type LucideIcon } from "lucide-react";

import heroDesktop from "@/images/hero-van-desktop.webp";
import heroMobile from "@/images/hero-van-mobile.webp";
import { defaultWaLink } from "@/lib/whatsapp";

export const container = "mx-auto w-full max-w-[1200px] px-6";
export const sectionPadding = "py-[clamp(56px,7vw,96px)]";

/** Bouton principal : ouvre toujours WhatsApp. */
export function WhatsAppButton({
  children,
  className = "",
  size = "lg",
}: {
  children: ReactNode;
  className?: string;
  size?: "lg" | "sm";
}) {
  return (
    <a
      href={defaultWaLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-gold font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-gold-dark ${
        size === "lg" ? "h-14 px-7.5 text-base" : "h-12 px-3 text-[15px] whitespace-nowrap"
      } ${className}`}
    >
      {size === "lg" && <MessageCircle className="size-4.5 shrink-0" aria-hidden="true" />}
      {children}
    </a>
  );
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`font-display text-[clamp(28px,3.4vw,44px)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance ${className}`}
    >
      {children}
    </h2>
  );
}

/** En-tête sans navigation : fixe sur ordinateur seulement, la barre du bas prend le relais sur mobile. */
function LandingHeader() {
  return (
    <header className="z-40 border-b border-white/8 bg-ink min-[821px]:sticky min-[821px]:top-0">
      <div className={`${container} flex h-15 items-center justify-between gap-4 md:h-18`}>
        <span className="relative block h-9 w-[148px] shrink-0 overflow-hidden md:h-12 md:w-[200px]">
          <Image
            src="/brand/logo-horizontal-on-dark.png"
            alt="SenegalDrive — Chauffeur privé"
            width={1080}
            height={1080}
            sizes="200px"
            loading="eager"
            className="absolute top-1/2 left-1/2 h-auto w-full max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </span>
        <a
          href={defaultWaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-gold/60 px-3.5 text-sm font-semibold text-white transition hover:bg-white/5 md:h-11 md:gap-2 md:px-5 md:text-[15px]"
        >
          <MessageCircle className="size-4 text-gold" aria-hidden="true" />
          Réserver
        </a>
      </div>
    </header>
  );
}

/** Gabarit commun : en-tête, contenu, puis bouton WhatsApp toujours visible sur mobile. */
export function LandingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ink text-white">
      <LandingHeader />
      <main>{children}</main>
      <div className="sticky bottom-0 z-40 border-t border-white/10 bg-ink px-4 py-3 min-[821px]:hidden">
        <WhatsAppButton className="w-full">Réserver sur WhatsApp</WhatsAppButton>
      </div>
    </div>
  );
}

const heroPoints = ["Réponse sous 15 min", "Sans prépaiement", "Annulation gratuite"];

export function LandingHero({
  eyebrow,
  title,
  text,
  price,
  priceNote,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  price: string;
  priceNote: string;
}) {
  const alt = "Van noir avec chauffeur privé au bord de l'océan, au coucher du soleil";
  const { srcSet: desktop } = getImageProps({ alt, sizes: "100vw", src: heroDesktop, width: 1376, height: 768 }).props;
  const mobile = getImageProps({ alt, sizes: "100vw", src: heroMobile, width: 768, height: 1376 }).props;

  return (
    <section className="hero-bg relative flex min-h-[720px] items-start overflow-hidden pt-9 pb-50 md:min-h-[640px] md:items-center md:py-18">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop} />
        <img
          src={mobile.src}
          srcSet={mobile.srcSet}
          sizes="100vw"
          alt={alt}
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 size-full translate-y-[17%] object-cover object-bottom md:translate-y-0 md:object-center"
        />
      </picture>
      {/* Voile de lisibilité */}
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,23,33,0.97)_0%,rgba(10,23,33,0.86)_58%,rgba(10,23,33,0.1)_80%,rgba(10,23,33,0.35)_100%)] md:bg-[linear-gradient(90deg,rgba(10,23,33,0.96)_0%,rgba(10,23,33,0.86)_40%,rgba(10,23,33,0.3)_70%,rgba(10,23,33,0.1)_100%)]"
        aria-hidden="true"
      />
      <div className={`${container} relative`}>
        <p className="mb-3.5 text-xs font-medium tracking-[0.14em] text-gold uppercase">{eyebrow}</p>
        <h1 className="mb-4.5 max-w-[700px] font-display text-[clamp(38px,5.6vw,64px)] leading-[1.04] font-semibold tracking-[-0.02em] text-balance">
          {title}
        </h1>
        <p className="mb-6 max-w-[490px] text-[17px] leading-relaxed text-[#c9d3da]">{text}</p>
        <p className="mb-6.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[#c9d3da]">dès</span>
          <span className="font-display text-[34px] leading-[1.1] font-semibold whitespace-nowrap text-gold">{price}</span>
          <span>{priceNote}</span>
        </p>
        <WhatsAppButton className="w-full md:w-auto">Réserver sur WhatsApp</WhatsAppButton>
        <ul className="mt-5.5 flex flex-wrap gap-x-5.5 gap-y-2 text-sm font-medium">
          {heroPoints.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <Check className="size-4 text-gold" strokeWidth={2.5} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Mot mis en valeur dans un titre. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal text-gold italic">{children}</em>;
}

export function TrustStrip({ items }: { items: { icon: LucideIcon; title: string; text: string }[] }) {
  return (
    <section className="bg-cream py-[clamp(36px,4vw,52px)] text-ink">
      <div className={`${container} grid gap-x-7 gap-y-6 [grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]`}>
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3.5">
            <Icon className="size-6 shrink-0 text-terracotta" aria-hidden="true" />
            <div>
              <h3 className="mb-1 font-display text-lg leading-[1.3] font-medium">{title}</h3>
              <p className="text-[15px] text-stone">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LandingFaq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <section className="bg-cream pb-[clamp(56px,7vw,96px)] text-ink">
      <div className="mx-auto w-full max-w-[860px] px-6">
        <SectionTitle className="mb-6.5">Avant de réserver.</SectionTitle>
        {items.map(({ question, answer }) => (
          <details key={question} className="border-t border-ink/12 py-4">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium">
              {question}
              <Plus className="faq-icon size-5 flex-none text-terracotta transition-transform" aria-hidden="true" />
            </summary>
            <p className="mt-2 mb-1.5 max-w-[640px] leading-relaxed text-stone">{answer}</p>
          </details>
        ))}
        <WhatsAppButton className="mt-6">Poser ma question</WhatsAppButton>
      </div>
    </section>
  );
}

export function FinalCta({ title, text }: { title: string; text: string }) {
  return (
    <section className={`bg-ink ${sectionPadding}`}>
      <div className={`${container} flex flex-col items-center text-center`}>
        <SectionTitle className="mb-4 max-w-[640px]">{title}</SectionTitle>
        <p className="mb-7.5 max-w-[480px] text-[17px] leading-relaxed text-pretty text-mist">{text}</p>
        <WhatsAppButton>Réserver sur WhatsApp</WhatsAppButton>
        <p className="mt-4.5 text-sm font-medium text-balance">Disponible 24h/24 · Wave, Orange Money ou espèces</p>
      </div>
    </section>
  );
}

// Réponses identiques sur les deux pages.
export const paymentFaq = {
  question: "Comment puis-je payer ?",
  answer:
    "Wave, Orange Money ou espèces au chauffeur. Facturation et virement possibles pour les entreprises.",
};
export const cancelFaq = {
  question: "Puis-je annuler ?",
  answer:
    "Oui, gratuitement jusqu'à 12 heures avant le départ. Aucun prépaiement n'est demandé.",
};
