import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Phone } from "lucide-react";

import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { action } from "@/components/site/buttons";
import { FaqList } from "@/components/site/blocks";
import { Icon } from "@/components/site/Icon";
import { ServiceCard } from "@/components/site/ServiceCard";
import { company } from "@/data/company";
import { findBySlug, relatedTo } from "@/data/services";
import { serviceWhatsappLink, telLink } from "@/lib/contact";
import { faqSchema, pageHead, serviceSchema } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!findBySlug(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const entry = findBySlug(params.slug);
    if (!entry) {
      return {
        meta: [{ title: "Service not found | Tekzbyte" }, { name: "robots", content: "noindex" }],
      };
    }
    const { service, category } = entry;
    const path = `/services/${entry.slug}`;
    return pageHead({
      title: `${service.name} | Tekzbyte`,
      description: `${service.name} by Tekzbyte: ${service.summary}`,
      path,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "All Services", path: "/services" },
        { name: service.name, path },
      ],
      schemas: [
        serviceSchema({
          name: service.name,
          description: service.overview ?? service.summary,
          category: category.name,
          path,
        }),
        ...(service.faqs?.length ? [faqSchema(service.faqs)] : []),
      ],
    });
  },
  component: ServicePage,
  notFoundComponent: ServiceNotFound,
});

function ServiceNotFound() {
  return (
    <div className="container-page py-24">
      <h1 className="text-4xl">Service not found</h1>
      <p className="mt-4 text-muted-foreground">That service page doesn't exist.</p>
      <Link to="/services/" className={`${action()} mt-8`}>
        Browse all services
      </Link>
    </div>
  );
}

function BulletList({ title, items }: { title: string; items: string[] | undefined }) {
  if (!items?.length) return null;
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 border-t py-3 text-sm leading-relaxed">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-text" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServicePage() {
  const { slug } = Route.useParams();
  const entry = findBySlug(slug);
  if (!entry) return <ServiceNotFound />;
  const { service, category, number } = entry;
  const related = relatedTo(entry);

  return (
    <>
      <section className="surface-ink">
        <div className="container-page py-12">
          <Breadcrumbs
            trail={[
              { label: "Home", to: "home" },
              { label: "All Services", to: "services" },
              { label: category.name, to: "services", category: category.id },
              { label: service.name },
            ]}
          />
          <p className="eyebrow mt-8">
            {category.name} · {number}
          </p>
          <div className="mt-4 flex items-start gap-4">
            <Icon
              name={service.icon}
              className="mt-1 hidden size-11 shrink-0 text-gold-text sm:block"
            />
            <div>
              <h1 className="text-4xl leading-tight sm:text-5xl">{service.name}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {service.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="space-y-12">
          {service.overview ? (
            <section>
              <h2 className="text-2xl">What is {service.name}?</h2>
              <p className="mt-4 text-lg leading-relaxed">{service.overview}</p>
            </section>
          ) : null}
          <BulletList title="What it offers" items={service.offers} />
          <BulletList title="Key features" items={service.features} />
          <BulletList title="Applications and use cases" items={service.useCases} />
          <BulletList title="Who can benefit?" items={service.audience} />
          {service.faqs?.length ? (
            <section>
              <h2 className="mb-4 text-2xl">Frequently asked questions</h2>
              <FaqList faqs={service.faqs} />
            </section>
          ) : null}
        </article>

        <aside>
          <div className="rounded-md border border-gold bg-card p-6 lg:sticky lg:top-24">
            <h2 className="text-xl">Enquire about this service</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tell us what you need. Scope and pricing are discussed per project.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link to="/contact/" search={{ service: entry.slug }} className={action()}>
                Use the enquiry form
              </Link>
              <a
                href={serviceWhatsappLink(service.name)}
                target="_blank"
                rel="noreferrer"
                className={action({ variant: "gold" })}
              >
                WhatsApp us
              </a>
              <a href={telLink} className={action({ variant: "outline" })}>
                <Phone aria-hidden="true" className="size-4" />
                {company.phoneDisplay}
              </a>
            </div>
          </div>
        </aside>
      </div>

      {related.length ? (
        <section className="border-t bg-card" aria-labelledby="related-title">
          <div className="container-page py-14">
            <h2 id="related-title" className="text-2xl">
              Related services
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ServiceCard entry={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
