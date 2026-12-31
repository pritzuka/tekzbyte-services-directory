import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { Icon } from "@/components/site/Icon";
import { categories } from "@/data/categories";
import { entries } from "@/data/services";

/** The 12 categories arranged around one centre: the "one ecosystem" idea, made navigable. */
export function EcosystemDial() {
  const [active, setActive] = useState<string | null>(null);
  const current = categories.find((category) => category.id === active);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 size-full">
        <g fill="none" className="stroke-gold">
          <circle cx="200" cy="200" r="168" strokeOpacity="0.45" />
          <circle cx="200" cy="200" r="120" strokeOpacity="0.2" />
          <circle cx="200" cy="200" r="100" strokeOpacity="0.35" strokeDasharray="1 7" />
          {categories.map((category, index) => (
            <line
              key={category.id}
              x1="200"
              y1="80"
              x2="200"
              y2="56"
              strokeOpacity={active === category.id ? 1 : 0.3}
              transform={`rotate(${index * 30} 200 200)`}
            />
          ))}
        </g>
      </svg>

      <ul aria-label="Solution categories">
        {categories.map((category, index) => {
          const angle = (index * Math.PI) / 6;
          // Rounded so the server and browser print identical style strings.
          const left = (50 + 42 * Math.sin(angle)).toFixed(3);
          const top = (50 - 42 * Math.cos(angle)).toFixed(3);
          return (
            <li
              key={category.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <Link
                to="/services/"
                search={{ category: category.id }}
                aria-label={category.name}
                title={category.name}
                onMouseEnter={() => setActive(category.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(category.id)}
                onBlur={() => setActive(null)}
                className="flex size-12 items-center justify-center rounded-full border border-input bg-card text-gold-text transition-colors hover:border-gold hover:bg-gold hover:text-gold-foreground"
              >
                <Icon name={category.icon} className="size-5" />
              </Link>
            </li>
          );
        })}
      </ul>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[27%] flex flex-col items-center justify-center text-center"
      >
        {current ? (
          <p className="font-display text-lg leading-snug">{current.name}</p>
        ) : (
          <>
            <p className="font-display text-5xl text-gold-text">{entries.length}</p>
            <p className="eyebrow mt-1">Solutions</p>
            <p className="mt-1 text-xs text-muted-foreground">One ecosystem</p>
          </>
        )}
      </div>
    </div>
  );
}
