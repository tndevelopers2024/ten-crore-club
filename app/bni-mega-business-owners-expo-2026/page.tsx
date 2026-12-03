import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, MapPin, Phone, Store } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { CTAButton } from "@/components/shared/CTAButton";
import { PageHero } from "@/components/shared/PageHero";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { getWhatsAppUrl } from "@/lib/utils";
import ExpoForm from "./ExpoForm";

export const metadata: Metadata = {
  title: "BNI Mega Business Owners Expo 2026",
  description: "Meet Alex Pandyan at Stall 11, Chennai Trade Centre, 4–5 December 2026.",
  alternates: { canonical: "https://tencroreclub.com/bni-mega-business-owners-expo-2026" },
};

const contactLink =
  "flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-ink-soft text-sm font-medium text-cream transition-colors hover:border-gold/60 hover:text-gold focus-visible:outline-2 focus-visible:outline-gold";

export default function BniPage() {
  return (
    <>
      <PageHero
        eyebrow="BNI Mega Business Owners Expo 2026"
        title={
          <>
            Welcome to <span className="gold-text inline-block">Ten crore club journey</span>
          </>
        }
        subtitle="Meet Alex Pandyan at the BNI Chennai CBD A Expo."
      >
        <ul
          aria-label="Expo details"
          className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-gold-light/80"
        >
          <li className="flex items-center gap-2 font-semibold text-cream">
            <Store aria-hidden="true" className="size-4 text-gold" />
            Stall 11
          </li>
          <li className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-4 text-gold" />
            4–5 December 2026
          </li>
          <li className="flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-4 text-gold" />
            Chennai Trade Centre
          </li>
        </ul>
      </PageHero>

      <SectionWrapper className="pt-0!">
        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <ExpoForm />

          <figure className="overflow-hidden rounded-xl border border-line bg-ink-card lg:order-first">
            <Image
              src="/bni/expo-poster.png"
              alt="Ten Crore Club expo poster featuring Alex Pandyan at Stall 11"
              width={1254}
              height={1254}
              sizes="(min-width: 1216px) 472px, (min-width: 1024px) 40vw, 100vw"
              className="block h-auto w-full"
            />
            <figcaption className="px-5 py-7 sm:px-8 sm:py-8">
              <blockquote className="text-center">
                <span aria-hidden="true" className="mx-auto block h-0.5 w-12 rounded-full bg-gold" />
                <p className="text-display-md mx-auto mt-5 max-w-[18ch] text-balance text-cream">
                  “Come visit my stall. Together we grow!”
                </p>
                <footer className="mt-4">
                  <span className="block text-sm font-semibold text-gold">Alex Pandyan</span>
                  <span className="mt-0.5 block text-xs text-gold-light/60">Founder, Ten Crore Club · Stall 11</span>
                </footer>
              </blockquote>

              <div className="mt-7 border-t border-line pt-6">
                <CTAButton
                  href="https://www.bnichennaicbda.com/"
                  variant="secondary"
                  className="min-h-12 w-full border-gold! font-semibold!"
                >
                  Register for free
                </CTAButton>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <a className={contactLink} href="tel:+919840441135">
                    <Phone aria-hidden="true" className="size-4 text-gold" />
                    Call Alex
                  </a>
                  <a
                    className={contactLink}
                    href={getWhatsAppUrl("919840441135", "Hi Alex, I saw your BNI Expo page.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp aria-hidden="true" className="size-4 text-gold" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </figcaption>
          </figure>
        </div>
      </SectionWrapper>
    </>
  );
}
