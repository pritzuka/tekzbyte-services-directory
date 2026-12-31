import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/Logo";
import { action } from "@/components/site/buttons";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { company } from "@/data/company";
import { telLink } from "@/lib/contact";

const links = [
  { to: "/", label: "Home", exact: true },
  { to: "/services/", label: "All Services", exact: false },
  { to: "/about/", label: "About", exact: false },
  { to: "/contact/", label: "Contact", exact: false },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="Tekzbyte home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.exact, includeSearch: false }}
              className="border-b-2 border-transparent py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "!border-gold !text-foreground" }}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact/" className={action({ size: "sm" })}>
            Make an enquiry
          </Link>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex size-11 items-center justify-center rounded-md border md:hidden"
            aria-label="Open menu"
          >
            <Menu aria-hidden="true" className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col gap-6">
            <SheetTitle className="text-left">
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: link.exact, includeSearch: false }}
                  className="border-b py-4 font-display text-xl"
                  activeProps={{ className: "text-gold-text" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <a href={telLink} className={action({ variant: "outline" })}>
              <Phone aria-hidden="true" className="size-4" />
              Call {company.phoneDisplay}
            </a>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
