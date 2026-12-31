import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/site/Icon";
import type { Entry, NamedEntry } from "@/data/services";

export function ServiceCard({ entry }: { entry: NamedEntry }) {
  const { service, slug, number } = entry;
  return (
    <article className="group flex h-full flex-col rounded-md border bg-card p-5 transition-colors hover:border-gold-text">
      <div className="flex items-center justify-between">
        <Icon name={service.icon} className="size-7 text-gold-text" />
        <span className="font-mono text-xs text-muted-foreground">{number}</span>
      </div>
      <h3 className="mt-5 text-xl leading-snug">
        <Link to="/services/$slug/" params={{ slug }} className="hover:text-gold-text">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4 text-sm font-semibold">
        {service.overview || service.offers?.length || service.features?.length || service.useCases?.length || service.audience?.length || service.faqs?.length ? (
          <Link
            to="/services/$slug/"
            params={{ slug }}
            aria-label={`Details of ${service.name}`}
            className="inline-flex items-center gap-1.5 hover:text-gold-text"
          >
            Details <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ) : null}
        <Link
          to="/contact/"
          search={{ service: slug }}
          aria-label={`Enquire about ${service.name}`}
          className="text-gold-text underline-offset-4 hover:underline"
        >
          Enquire
        </Link>
      </div>
    </article>
  );
}

/** A slot in the inventory whose name has not been supplied yet. */
export function PendingCard({ entry }: { entry: Entry }) {
  return (
    <div className="flex h-full min-h-28 flex-col justify-between rounded-md border border-dashed border-input p-5">
      <span className="font-mono text-xs text-muted-foreground">{entry.number}</span>
      <div className="mt-4">
        <p className="font-display text-base text-muted-foreground">To be announced</p>
        <p className="sr-only">Unnamed solution in {entry.category.name}</p>
      </div>
    </div>
  );
}
