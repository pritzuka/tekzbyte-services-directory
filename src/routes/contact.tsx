import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { action } from "@/components/site/buttons";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/data/categories";
import { company } from "@/data/company";
import { findBySlug, namedIn } from "@/data/services";
import { enquiryText, generalWhatsappLink, telLink, whatsappLink } from "@/lib/contact";
import { pageHead } from "@/lib/seo";

const GENERAL = "general";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ service: z.string().optional().catch(undefined) }),
  head: () =>
    pageHead({
      title: "Contact Tekzbyte | Call or WhatsApp +91 9447153907",
      description:
        "Send Tekzbyte an enquiry about AI, software, web, design or other services. Call or WhatsApp +91 9447153907.",
      path: "/contact",
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ],
    }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(1500, "Please keep the message under 1500 characters."),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const fieldClass =
  "mt-2 w-full rounded-md border border-input bg-card px-3.5 text-base aria-invalid:border-destructive";

/** The value can be a service slug or a category id. */
const labelFor = (value: string) =>
  findBySlug(value)?.service.name ??
  categories.find((category) => category.id === value)?.name ??
  "General enquiry";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  return message ? (
    <p id={id} className="mt-1.5 text-sm text-destructive">
      {message}
    </p>
  ) : null;
}

function ContactPage() {
  const search = Route.useSearch();
  const hydrated = useHydrated();
  const [chosen, setChosen] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [preparedLink, setPreparedLink] = useState<string | null>(null);

  const requested = hydrated ? search.service : undefined;
  const service =
    chosen ?? (requested && labelFor(requested) !== "General enquiry" ? requested : GENERAL);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(form));
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof Errors;
        next[field] ??= issue.message;
      }
      setErrors(next);
      setPreparedLink(null);
      const first = parsed.error.issues[0]?.path[0];
      if (first) document.getElementById(`enquiry-${String(first)}`)?.focus();
      return;
    }
    setErrors({});
    const link = whatsappLink(enquiryText({ ...parsed.data, service: labelFor(service) }));
    setPreparedLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section className="surface-ink">
        <div className="container-page py-12">
          <Breadcrumbs trail={[{ label: "Home", to: "home" }, { label: "Contact" }]} />
          <h1 className="mt-6 text-4xl leading-tight sm:text-5xl">Contact Tekzbyte</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Ask about any service, product or idea. Calls and WhatsApp messages go to{" "}
            {company.phoneDisplay}.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="form-title">
          <h2 id="form-title" className="text-2xl">
            Send an enquiry on WhatsApp
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            This form opens WhatsApp with your message filled in. Nothing is sent until you press
            send in WhatsApp, and this website does not store what you type.
          </p>

          <form
            noValidate
            onSubmit={submit}
            onChange={() => setPreparedLink(null)}
            className="mt-8 space-y-5"
          >
            <div>
              <label htmlFor="enquiry-service" className="text-sm font-semibold">
                Service
              </label>
              <Select
                value={service}
                onValueChange={(value) => {
                  setChosen(value);
                  setPreparedLink(null);
                }}
              >
                <SelectTrigger id="enquiry-service" className="mt-2 h-12 bg-card text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-80">
                  <SelectItem value={GENERAL}>General enquiry</SelectItem>
                  {categories.map((category) => (
                    <SelectGroup key={category.id}>
                      <SelectLabel className="text-gold-text">{category.name}</SelectLabel>
                      {namedIn(category.id).map((entry) => (
                        <SelectItem key={entry.slug} value={entry.slug}>
                          {entry.service.name}
                        </SelectItem>
                      ))}
                      <SelectItem value={category.id}>Something else in {category.name}</SelectItem>
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-name" className="text-sm font-semibold">
                  Name
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`${fieldClass} h-12`}
                />
                <FieldError id="name-error" message={errors.name} />
              </div>
              <div>
                <label htmlFor="enquiry-email" className="text-sm font-semibold">
                  Email
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${fieldClass} h-12`}
                />
                <FieldError id="email-error" message={errors.email} />
              </div>
            </div>

            <div>
              <label htmlFor="enquiry-message" className="text-sm font-semibold">
                Message
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={6}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${fieldClass} py-3`}
              />
              <FieldError id="message-error" message={errors.message} />
            </div>

            <button
              type="submit"
              disabled={!hydrated}
              className={`${action()} cursor-pointer disabled:opacity-60`}
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              Continue in WhatsApp
            </button>

            <div role="status">
              {preparedLink ? (
                <p className="rounded-md border border-gold bg-card p-4 text-sm">
                  Your message is ready. Press send in WhatsApp to deliver it.{" "}
                  <a
                    href={preparedLink}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-gold-text underline underline-offset-4"
                  >
                    WhatsApp didn't open? Open it here.
                  </a>
                </p>
              ) : null}
            </div>
          </form>
        </section>

        <aside>
          <h2 className="text-2xl">Reach us directly</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={telLink}
                className={`${action({ variant: "outline" })} w-full justify-start py-3`}
              >
                <Phone aria-hidden="true" className="size-4 text-gold-text" />
                Call {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={generalWhatsappLink}
                target="_blank"
                rel="noreferrer"
                className={`${action({ variant: "outline" })} w-full justify-start py-3`}
              >
                <MessageCircle aria-hidden="true" className="size-4 text-gold-text" />
                WhatsApp {company.phoneDisplay}
              </a>
            </li>
            {company.email ? (
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className={`${action({ variant: "outline" })} w-full justify-start py-3`}
                >
                  {company.email}
                </a>
              </li>
            ) : null}
          </ul>
        </aside>
      </div>
    </>
  );
}
