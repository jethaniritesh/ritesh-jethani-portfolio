import { cva } from "class-variance-authority";

/** Shared button look for links and buttons across the site. */
export const btn = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        navy: "bg-navy text-navy-foreground shadow-sm hover:bg-navy/90",
        outline: "border border-border bg-card text-navy hover:border-primary hover:text-primary",
        onDark: "bg-navy-foreground text-navy hover:bg-navy-foreground/90",
        ghostOnDark:
          "border border-navy-foreground/30 text-navy-foreground hover:bg-navy-foreground/10",
      },
      size: {
        md: "h-11 px-5 text-sm",
        sm: "h-9 px-4 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
