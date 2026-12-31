import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/site/Logo";
import { categories } from "@/data/categories";
import { company, founder } from "@/data/company";
import { generalWhatsappLink, telLink } from "@/lib/contact";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-gold-text";

export function SiteFooter() {
  return (
    <footer className="surface-ink border-t">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.3fr_2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs font-display text-lg italic">{company.tagline}</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{company.slogan}</p>
        </div>

        <nav aria-label="Service categories">
          <p className="eyebrow">Solution categories</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {categories.map((category) => (
              <li key={category.id}>
                <Link to="/services/" search={{ category: category.id }} className={linkClass}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8">
          <nav aria-label="Company">
            <p className="eyebrow">Company</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/services/" className={linkClass}>
                  All services
                </Link>
              </li>
              <li>
                <Link to="/about/" className={linkClass}>
                  About Tekzbyte
                </Link>
              </li>
              <li>
                <Link to="/contact/" className={linkClass}>
                  Contact and enquiries
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="eyebrow">Get in touch</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={telLink} className={linkClass}>
                  Call {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={generalWhatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  WhatsApp {company.phoneDisplay}
                </a>
              </li>
              {company.email ? (
                <li>
                  <a href={`mailto:${company.email}`} className={linkClass}>
                    {company.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {company.foundingDate.slice(0, 4)} {company.name}. All rights reserved.
          </p>
          <p>
            Founded by{" "}
            <a href={founder.website} target="_blank" rel="noreferrer" className="underline">
              {founder.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
