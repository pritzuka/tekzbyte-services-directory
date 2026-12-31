import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";

import { action } from "@/components/site/buttons";
import { company } from "@/data/company";
import type { Faq } from "@/data/services";
import { generalWhatsappLink, telLink } from "@/lib/contact";

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">{title}</h2>
      {children ? <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p> : null}
    </div>
  );
}

/** Native <details> keeps every answer in the page's HTML, matching the FAQ structured data. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t">
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg">{faq.question}</h3>
            <Plus
              aria-hidden="true"
              className="size-4 shrink-0 text-gold-text transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="surface-ink" aria-labelledby="cta-title">
      <div className="container-page grid items-center gap-8 py-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="eyebrow">Enquiries</p>
          <h2 id="cta-title" className="mt-3 text-3xl sm:text-4xl">
            Tell us what you want to build.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Describe the problem in your own words. Call or message {company.phoneDisplay}, or use
            the enquiry form.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link to="/contact/" className={action({ variant: "gold" })}>
            Make an enquiry
          </Link>
          <a
            href={generalWhatsappLink}
            target="_blank"
            rel="noreferrer"
            className={action({ variant: "outline" })}
          >
            WhatsApp
          </a>
          <a href={telLink} className={action({ variant: "outline" })}>
            Call
          </a>
        </div>
      </div>
    </section>
  );
}
