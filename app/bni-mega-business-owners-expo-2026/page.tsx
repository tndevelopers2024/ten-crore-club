import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, MapPin, Phone, Store } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import { PageHero } from "@/components/shared/PageHero";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import ExpoForm from "./ExpoForm";

export const metadata: Metadata = {
  title: "BNI Mega Business Owners Expo 2026",
  description: "Meet Alex Pandyan at Stall 11, Chennai Trade Centre, 4–5 December 2026.",
  alternates: { canonical: "https://tencroreclub.com/bni-mega-business-owners-expo-2026" },
};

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
            <figcaption className="space-y-5 p-6 sm:p-7">
              <blockquote>
                <p className="text-display-md text-cream">“Come visit my stall. Together we grow!”</p>
                <footer className="mt-2 text-sm font-semibold text-gold">Alex Pandyan</footer>
              </blockquote>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <CTAButton href="https://www.bnichennaicbda.com/" variant="secondary">
                  Register for free
                </CTAButton>
                <a
                  className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-gold-light/80 underline-offset-4 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-gold"
                  href="tel:+919840441135"
                >
                  <Phone aria-hidden="true" className="size-4 text-gold" />
                  Call Alex
                </a>
              </div>
            </figcaption>
          </figure>
        </div>
      </SectionWrapper>
    </>
  );
}
