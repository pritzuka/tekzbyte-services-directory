import { cva } from "class-variance-authority";

export const action = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 text-sm font-semibold transition-colors",
  {
    variants: {
      variant: {
        gold: "border-gold bg-gold text-gold-foreground hover:bg-gold/85",
        solid: "border-primary bg-primary text-primary-foreground hover:bg-primary/88",
        outline: "border-input text-foreground hover:border-gold-text hover:bg-accent",
      },
      size: { default: "", sm: "min-h-9 px-3.5 text-[0.8125rem]" },
    },
    defaultVariants: { variant: "solid", size: "default" },
  },
);
