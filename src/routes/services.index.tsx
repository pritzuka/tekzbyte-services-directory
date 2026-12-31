import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { z } from "zod";

import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { action } from "@/components/site/buttons";
import { CtaBand } from "@/components/site/blocks";
import { PendingCard, ServiceCard } from "@/components/site/ServiceCard";
import { categories } from "@/data/categories";
import { company } from "@/data/company";
import { entries, namedEntries } from "@/data/services";
import { whatsappLink } from "@/lib/contact";
import { filterEntries } from "@/lib/search";
import { pageHead } from "@/lib/seo";

const searchSchema = z.object({
  q: z.string().optional().catch(undefined),
  category: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/services/")({
  validateSearch: searchSchema,
  head: () =>
    pageHead({
      title: "All Services and Solutions | Tekzbyte",
      description:
        "Search Tekzbyte's directory of 90+ brand solutions in 12 categories, including AI chatbot development, AI agents, automation, logo, UI/UX and motion design.",
      path: "/services",
      crumbs: [
        { name: "Home", path: "/" },
        { name: "All Services", path: "/services" },
      ],
    }),
  component: ServicesPage,
});

const chipClass = (selected: boolean) =>
  `flex min-h-10 shrink-0 items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-left text-sm font-medium transition-colors lg:w-full lg:shrink ${
    selected
      ? "border-primary bg-primary text-primary-foreground"
      : "border-border hover:border-gold-text hover:bg-accent"
  }`;

function ServicesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  // The static page is generated without a query, so apply URL filters after it loads.
  const hydrated = useHydrated();
  const query = hydrated ? (search.q ?? "") : "";
  const selected = hydrated
    ? categories.find((category) => category.id === search.category)
    : undefined;

  const results = filterEntries(query, selected?.id);
  const namedCount = results.filter((entry) => entry.service).length;

  const update = (next: { q?: string | undefined; category?: string | undefined }) =>
    navigate({
      to: "./",
      search: { q: next.q || undefined, category: next.category || undefined },
      replace: true,
      resetScroll: false,
    });

  return (
    <>
      <section className="surface-ink">
        <div className="container-page py-12">
          <Breadcrumbs trail={[{ label: "Home", to: "home" }, { label: "All Services" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-tight sm:text-5xl">
            All Tekzbyte services and solutions
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            {company.solutionsHighlight} brand solutions: {entries.length} places in{" "}
            {categories.length} categories. {namedEntries.length} are detailed today; the rest are
            marked “To be announced”.
          </p>
          <div role="search" className="relative mt-8 max-w-2xl">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gold-text"
            />
            <label htmlFor="service-search" className="sr-only">
              Search services by name or keyword
            </label>
            <input
              id="service-search"
              type="search"
              autoComplete="off"
              disabled={!hydrated}
              value={query}
              onChange={(event) => update({ q: event.target.value, category: selected?.id })}
              placeholder={hydrated ? "Search services, e.g. logo" : "Loading search…"}
              className="h-13 w-full rounded-md border border-input bg-card pr-12 pl-12 text-base placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => update({ category: selected?.id })}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md hover:bg-accent"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-8 py-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside>
          <nav
            aria-label="Filter by category"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:sticky lg:top-20 lg:mx-0 lg:max-h-[calc(100vh-6rem)] lg:flex-col lg:gap-1.5 lg:overflow-y-auto lg:px-0"
          >
            <button
              type="button"
              aria-pressed={!selected}
              onClick={() => update({ q: query })}
              className={`${chipClass(!selected)} cursor-pointer`}
            >
              <span>All categories</span>
              <span className="font-mono text-xs opacity-70">{entries.length}</span>
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selected?.id === category.id}
                onClick={() => update({ q: query, category: category.id })}
                className={`${chipClass(selected?.id === category.id)} cursor-pointer whitespace-nowrap lg:whitespace-normal`}
              >
                <span>{category.name}</span>
                <span className="font-mono text-xs opacity-70">{category.size}</span>
              </button>
            ))}
          </nav>
        </aside>

        <div>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {query
              ? `${namedCount} ${namedCount === 1 ? "service matches" : "services match"} “${query}”`
              : `Showing ${results.length} solutions${selected ? ` in ${selected.name}` : ""}`}
          </p>

          {results.length === 0 ? (
            <div className="mt-6 rounded-md border border-dashed border-input p-8">
              <h2 className="text-2xl">No matching service</h2>
              <p className="mt-2 max-w-lg text-sm text-muted-foreground">
                Nothing named in the directory matches “{query}”
                {selected ? ` in ${selected.name}` : ""}. Try another word, or ask us directly.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => update({})}
                  className={`${action()} cursor-pointer`}
                >
                  Clear search and filters
                </button>
                <a
                  href={whatsappLink(`Hello Tekzbyte, do you offer "${query}"?`)}
                  target="_blank"
                  rel="noreferrer"
                  className={action({ variant: "outline" })}
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          ) : null}

          {categories.map((category, index) => {
            const inCategory = results.filter((entry) => entry.category.id === category.id);
            if (inCategory.length === 0) return null;
            const hasNamed = namedEntries.some((entry) => entry.category.id === category.id);
            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-title`}
                className="scroll-mt-24 pt-10"
              >
                <div className="border-b pb-4">
                  <p className="eyebrow">Category {String(index + 1).padStart(2, "0")}</p>
                  <h2 id={`${category.id}-title`} className="mt-2 text-2xl sm:text-3xl">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{category.summary}</p>
                  {!hasNamed ? (
                    <p className="mt-3 text-sm">
                      Solution names in this category are still to be announced.{" "}
                      <Link
                        to="/contact/"
                        search={{ service: category.id }}
                        aria-label={`Ask about ${category.name}`}
                        className="font-semibold text-gold-text underline underline-offset-4"
                      >
                        Ask about this category
                      </Link>
                    </p>
                  ) : null}
                </div>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {inCategory.map((entry) => (
                    <li key={entry.number}>
                      {entry.service ? (
                        <ServiceCard entry={entry} />
                      ) : (
                        <PendingCard entry={entry} />
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
