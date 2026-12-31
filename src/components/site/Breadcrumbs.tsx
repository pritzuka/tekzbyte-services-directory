import { Link } from "@tanstack/react-router";
import { Fragment } from "react";

export type TrailItem = { label: string; to?: "home" | "services"; category?: string };

const crumbClass = "underline-offset-4 hover:underline";

function Crumb({ label, to, category }: TrailItem) {
  if (to === "home") {
    return (
      <Link to="/" className={crumbClass}>
        {label}
      </Link>
    );
  }
  if (to === "services") {
    return (
      <Link to="/services/" search={category ? { category } : {}} className={crumbClass}>
        {label}
      </Link>
    );
  }
  return (
    <span aria-current="page" className="text-foreground">
      {label}
    </span>
  );
}

export function Breadcrumbs({ trail }: { trail: TrailItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
        {trail.map((item, index) => (
          <Fragment key={item.label + index}>
            {index > 0 ? <li aria-hidden="true">/</li> : null}
            <li>
              <Crumb {...item} />
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
