import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Instagram } from "lucide-react";

import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { action } from "@/components/site/buttons";
import { CtaBand, SectionHeading } from "@/components/site/blocks";
import { Icon } from "@/components/site/Icon";
import { categories } from "@/data/categories";
import { company, founder } from "@/data/company";
import { pageHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Tekzbyte and Founder Irfan N",
      description:
        "Tekzbyte is a technology company founded in March 2026 by Irfan N. Read about its vision, mission, approach and connected service ecosystem.",
      path: "/about",
      crumbs: [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": `${SITE_URL}/#founder`,
          name: founder.name,
          jobTitle: "Founder & CEO",
          description: founder.bio,
          worksFor: { "@id": `${SITE_URL}/#organization` },
          knowsAbout: founder.expertise,
          url: founder.website,
          sameAs: [founder.instagramUrl],
        },
      ],
    }),
  component: AboutPage,
});

const principles = [
  {
    title: "Vision",
    text: "A connected ecosystem of digital brands, products and services where technology and education strengthen each other.",
  },
  {
    title: "Mission",
    text: "To build useful technology solutions and help people understand and use them with confidence.",
  },
  {
    title: "Development philosophy",
    text: "Start from the real problem, keep the solution as simple as it can be, and finish it with care. That is where luxury meets logic.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="surface-ink">
        <div className="container-page py-12">
          <Breadcrumbs trail={[{ label: "Home", to: "home" }, { label: "About" }]} />
          <h1 className="mt-6 text-4xl leading-tight sm:text-5xl">About Tekzbyte</h1>
          <p className="mt-4 max-w-2xl font-display text-xl italic text-gold-text">
            {company.tagline}
          </p>
        </div>
      </section>

      <section className="container-page grid gap-10 py-16 lg:grid-cols-2">
        <SectionHeading eyebrow="Introduction" title="A technology company with one ecosystem" />
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <p className="text-lg text-foreground">
            Tekzbyte is a technology company, founded in {company.foundingLabel}, that offers
            services and solutions across {categories.length} connected areas.
          </p>
          <p>
            Its approach is technology-focused: software, automation and artificial intelligence are
            treated as working tools, supported by design, marketing and education so that what gets
            built is also understood and used.
          </p>
          <p>{company.slogan}</p>
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="container-page grid gap-10 py-16 md:grid-cols-3">
          {principles.map((item) => (
            <div key={item.title} className="border-t-2 border-gold pt-5">
              <h2 className="text-2xl">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <SectionHeading eyebrow="Service ecosystem" title="How does the ecosystem fit together?">
          Each category can stand alone, and each can support another: a product needs design, a
          launch needs marketing, a team needs training.
        </SectionHeading>
        <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id} className="border-b">
              <Link
                to="/services/"
                search={{ category: category.id }}
                className="flex items-center gap-3 py-4 text-sm font-medium hover:text-gold-text"
              >
                <Icon name={category.icon} className="size-5 shrink-0 text-gold-text" />
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="founder" className="surface-ink" aria-labelledby="founder-title">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow">{founder.role}</p>
            <h2 id="founder-title" className="mt-3 text-4xl">
              {founder.name}
            </h2>
            <p className="mt-3 text-sm text-gold-text">{founder.headline}</p>
            <p className="mt-6 leading-relaxed">{founder.bio}</p>
            <h3 className="mt-8 text-xl">Founder's vision</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{founder.vision}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={founder.website}
                target="_blank"
                rel="noreferrer"
                className={action({ variant: "gold" })}
              >
                Personal website <ExternalLink aria-hidden="true" className="size-4" />
              </a>
              <a
                href={founder.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className={action({ variant: "outline" })}
              >
                <Instagram aria-hidden="true" className="size-4" />
                {founder.instagramHandle}
              </a>
            </div>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="text-xl">Professional achievements</h3>
              <ul className="mt-4">
                {founder.achievements.map((item) => (
                  <li key={item} className="border-t py-3 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl">Areas of expertise</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {founder.expertise.map((item) => (
                  <li key={item} className="rounded-md border px-3 py-1.5 text-xs">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
