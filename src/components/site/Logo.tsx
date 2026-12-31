export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="6" className="fill-[oklch(0.19_0.014_70)]" />
      <path
        d="M32 6 58 32 32 58 6 32Z"
        fill="none"
        strokeWidth="2"
        className="stroke-[oklch(0.77_0.115_83)]"
      />
      <path d="M20 22h24v6h-9v18h-6V28h-9z" className="fill-[oklch(0.83_0.11_86)]" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-8 shrink-0" />
      <span className="font-display text-lg font-semibold tracking-[0.18em] uppercase">
        Tekzbyte
      </span>
    </span>
  );
}
