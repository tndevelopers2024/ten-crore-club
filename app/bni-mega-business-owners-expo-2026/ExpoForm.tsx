"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle, Loader2, Mail, Phone, UserRound } from "lucide-react";
import { Field, TextInput } from "@/components/ui/FormControls";
import { getWhatsAppUrl } from "@/lib/utils";

const questions = [
  { name: "invested", label: "Have you already invested in mutual funds :" },
  { name: "ready", label: "Are you ready to start your investment journey with us :" },
] as const;

const fields = [
  { name: "name", label: "Name :", icon: UserRound, type: "text", autoComplete: "name", maxLength: 100 },
  { name: "phone", label: "Phone num:", icon: Phone, type: "tel", autoComplete: "tel", maxLength: 25 },
  { name: "email", label: "Email I’d :", icon: Mail, type: "email", autoComplete: "email", maxLength: 254 },
] as const;

export default function ExpoForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "invalid" | "whatsapp">("idle");
  const [whatsapp, setWhatsapp] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const payload = Object.fromEntries(details);
    const message = [
      "Hi Alex, I’m interested in Ten Crore Club from the BNI Expo.",
      ...[...fields, ...questions].map(({ name, label }) => `${label} ${details.get(name)}`),
    ].join("\n");
    const whatsappUrl = getWhatsAppUrl(undefined, message);

    setStatus("sending");
    setWhatsapp(whatsappUrl);
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, type: "bni" }),
      });
      if (response.status === 400) {
        setStatus("invalid");
        return;
      }
      const result = await response.json();
      if (response.ok && result.success === true && !result.simulated) {
        setStatus("sent");
        return;
      }
    } catch {}
    // Email failed (e.g. Hostinger's sending limit): hand the details to Alex on WhatsApp instead.
    setStatus("whatsapp");
    window.location.assign(whatsappUrl);
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-gold/40 bg-ink-card p-8 text-center" role="status">
        <CheckCircle aria-hidden="true" className="mx-auto size-12 text-gold" />
        <h2 className="mt-4 text-display-md text-cream">Thanks for reaching out.</h2>
        <p className="mt-2 text-gold-light/70">Your details were sent to Alex.</p>
        <a
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-red-mid px-6 font-semibold text-on-accent transition-colors hover:bg-red-vivid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Also send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      aria-labelledby="bni-form-heading"
      className="space-y-6 overflow-hidden rounded-xl border border-line bg-ink-card shadow-sm"
      onSubmit={submit}
    >
      <div className="border-b border-gold/15 bg-linear-to-br from-gold/12 to-ink-card px-5 py-5 sm:px-8 sm:py-6">
        <h2 id="bni-form-heading" className="text-display-lg max-w-[24ch] text-pretty text-cream">
          Let’s get started with basic details of you.
        </h2>
      </div>

      <div className="space-y-6 px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          {fields.map(({ name, label, icon: Icon, ...props }) => (
            <Field
              key={name}
              label={label}
              htmlFor={`bni-${name}`}
              className={name === "email" ? "sm:col-span-2" : undefined}
            >
              <div className="relative">
                <Icon
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-gold"
                />
                <TextInput
                  id={`bni-${name}`}
                  name={name}
                  className="min-h-12 rounded-md! bg-ink-soft! pl-10!"
                  required
                  {...props}
                />
              </div>
            </Field>
          ))}
        </div>

        <div className="divide-y divide-line rounded-lg border border-line bg-ink-soft px-4 sm:px-5">
          {questions.map(({ name, label }) => (
            <div key={name} className="py-4">
              <fieldset className="min-w-0">
                <legend className="mb-2.5 text-sm font-medium text-cream">{label}</legend>
                <div className="grid max-w-60 grid-cols-2 gap-2">
                  {["Yes", "No"].map((answer) => (
                    <label
                      key={answer}
                      className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-line bg-ink px-3.5 text-sm text-cream transition-colors hover:border-gold/50 has-checked:border-gold has-checked:bg-gold/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold"
                    >
                      <input className="size-4 accent-gold" type="radio" name={name} value={answer} required />
                      {answer}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          ))}
        </div>

        {status === "invalid" && (
          <p role="alert" className="rounded-xl border border-red-vivid/30 bg-red-deep/5 p-4 text-sm leading-relaxed text-cream">
            Check your phone number and email, then try again.
          </p>
        )}

        {status === "whatsapp" && (
          <p role="status" className="rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm leading-relaxed text-cream">
            Opening WhatsApp to send your details to Alex. If it doesn’t open,{" "}
            <a className="font-semibold underline underline-offset-4 hover:text-gold" href={whatsapp} target="_blank" rel="noopener noreferrer">
              tap here
            </a>.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-mid px-6 py-3.5 font-semibold text-on-accent shadow-[0_8px_18px_-12px_var(--color-red-mid)] transition-colors hover:bg-red-vivid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 motion-safe:animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send my details
              <ArrowRight aria-hidden="true" className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
