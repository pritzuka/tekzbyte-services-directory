import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { action } from "@/components/site/buttons";
import { CtaBand, FaqList, SectionHeading } from "@/components/site/blocks";
import { EcosystemDial } from "@/components/site/EcosystemDial";
import { Icon } from "@/components/site/Icon";
import { categories } from "@/data/categories";
import { company, founder } from "@/data/company";
import { entries, entriesIn, namedIn, type Faq } from "@/data/services";
import { generalWhatsappLink } from "@/lib/contact";
import { faqSchema, pageHead } from "@/lib/seo";

const faqs: Faq[] = [
  {
    question: "What is Tekzbyte?",
    answer:
      "Tekzbyte is a technology company founded in March 2026 by Irfan N. It brings services and solutions in AI, software, web and apps, gaming, marketing, education, design and more into one ecosystem.",
  },
  {
    question: "What does Tekzbyte offer?",
    answer: `A directory of ${company.solutionsHighlight} brand solutions organised in ${categories.length} categories, from AI chatbot development and custom AI agents to logo, UI/UX and motion design.`,
  },
  {
    question: "How can I enquire about a service?",
    answer: `Call or WhatsApp ${company.phoneDisplay}, or use the enquiry form to prepare a WhatsApp message with your details.`,
  },
];

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Tekzbyte | AI, Software, Web, Design and Technology Services",
      description:
        "Tekzbyte brings 90+ brand solutions in 12 categories into one ecosystem: AI chatbots and agents, software, web and apps, gaming, marketing, education and design.",
      path: "/",
      schemas: [faqSchema(faqs)],
    }),
  component: Index,
});

const reasons = [
  {
    title: "One ecosystem",
    text: "Related needs, from a chatbot to the brand it speaks for, can be discussed with one company.",
  },
  {
    title: "Logic before decoration",
    text: "Work starts with the problem to be solved. The design follows from it.",
  },
  {
    title: "Practical technology",
    text: "An emphasis on real-world development: tools people can actually use and maintain.",
  },
  {
    title: "Education in the DNA",
    text: "Led by a founder who has taught programming and freelancing since 2020, so explanations come in plain language.",
  },
];

const approach = [
  { step: "Understand", text: "What you need, who it is for and what already exists." },
  { step: "Design", text: "A clear plan and scope before anything is built." },
  { step: "Build", text: "Development in reviewable pieces." },
  { step: "Refine", text: "Improvements based on how the solution is really used." },
];

function CapabilityList({ categoryId }: { categoryId: "ai-automation" | "creative-design" }) {
  const category = categories.find((item) => item.id === categoryId);
  return (
    <div>
      <h3 className="text-2xl">{category?.name}</h3>
      <ul className="mt-4 border-t">
        {namedIn(categoryId).map((entry) => (
          <li key={entry.slug} className="border-b">
            <Link
              to="/services/$slug/"
              params={{ slug: entry.slug }}
              className="group flex items-center gap-3 py-3.5 text-sm font-medium hover:text-gold-text"
            >
              <Icon name={entry.service.icon} className="size-5 shrink-0 text-gold-text" />
              <span className="flex-1">{entry.service.name}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 opacity-40 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Index() {
  return (
    <>
      <section className="surface-ink">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="eyebrow">{company.slogan}</p>
            <h1 className="mt-5 text-4xl leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
              Technology services, engineered as one ecosystem.
            </h1>
            <p className="mt-5 font-display text-xl italic text-gold-text">{company.tagline}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
              Tekzbyte is a technology company working across AI and automation, software, web and
              apps, gaming, digital marketing, education and digital design.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services/" className={action({ variant: "gold" })}>
                Explore all services <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a
                href={generalWhatsappLink}
                target="_blank"
                rel="noreferrer"
                className={action({ variant: "outline" })}
              >
                Talk on WhatsApp
              </a>
            </div>
          </div>
          <EcosystemDial />
        </div>
        <div className="border-t">
          <dl className="container-page grid grid-cols-3 divide-x">
            {[
              [company.solutionsHighlight, "Brand solutions"],
              [String(categories.length), "Categories"],
              ["1", "Connected ecosystem"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse px-3 py-6 text-center">
                <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{label}</dt>
                <dd className="font-display text-3xl text-gold-text sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page grid gap-10 py-20 lg:grid-cols-2">
        <SectionHeading eyebrow="The company" title="What is Tekzbyte?" />
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <p className="text-lg text-foreground">
            Tekzbyte is a technology company that organises its services, products and solutions
            into one connected directory.
          </p>
          <p>
            Founded in {company.foundingLabel} by {founder.name}, it is built around a simple idea:
            a business rarely needs just one thing. Software, a website, automation, design and
            marketing work better when they are planned to fit together.
          </p>
          <Link
            to="/about/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-text"
          >
            About Tekzbyte and its founder <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section className="border-y bg-card" aria-label="Solution categories">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow={`${company.solutionsHighlight} Brand Solutions`}
            title="Twelve categories, one directory"
          >
            {entries.length} solution places across the Tekzbyte ecosystem. Choose a category to see
            what sits inside it.
          </SectionHeading>
          <ol className="mt-10 grid gap-px overflow-hidden border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <li key={category.id} className="bg-card">
                <Link
                  to="/services/"
                  search={{ category: category.id }}
                  className="group flex h-full flex-col p-6 transition-colors hover:bg-accent"
                >
                  <span className="flex items-center justify-between">
                    <Icon name={category.icon} className="size-7 text-gold-text" />
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3 className="mt-5 text-xl">{category.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {category.summary}
                  </p>
                  <span className="mt-5 flex items-center justify-between text-sm font-semibold group-hover:text-gold-text">
                    {entriesIn(category.id).length} solutions
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeading eyebrow="Featured capabilities" title="Technology and design we build with">
          Two places to start: intelligent automation, and the design that makes a product feel like
          yours.
        </SectionHeading>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <CapabilityList categoryId="ai-automation" />
          <CapabilityList categoryId="creative-design" />
        </div>
      </section>

      <section className="surface-ink">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[1.3fr_1fr]">
          <SectionHeading
            eyebrow="Proprietary products & platforms"
            title="Tekzbyte's own products and AI platforms"
          >
            Alongside services, the ecosystem reserves a category for Tekzbyte's own products. Their
            names and details will be published here.
          </SectionHeading>
          <div className="lg:justify-self-end">
            <Link
              to="/services/"
              search={{ category: "products-platforms" }}
              className={action({ variant: "outline" })}
            >
              View the product category <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeading eyebrow="Why choose Tekzbyte?" title="Where luxury meets logic" />
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <li key={reason.title} className="border-t-2 border-gold pt-5">
              <h3 className="text-xl">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-20 text-2xl">Our approach</h2>
        <ol className="mt-6 grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((item, index) => (
            <li key={item.step} className="bg-background p-6">
              <span className="font-mono text-xs text-gold-text">Step {index + 1}</span>
              <h3 className="mt-3 text-xl">{item.step}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page grid gap-10 pb-20 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="Quick answers" title="Common questions" />
        <FaqList faqs={faqs} />
      </section>

      <CtaBand />
    </>
  );
}
