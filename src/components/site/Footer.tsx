import { Link } from "@tanstack/react-router";

import { profile } from "@/data/profile";

import { contactIcons } from "./icons";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-muted">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <p className="font-heading text-lg font-semibold text-navy-foreground">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed">{profile.tagline}</p>
        </div>
        <nav aria-label="Footer" className="text-sm">
          <p className="font-heading font-semibold text-navy-foreground">Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            <li><Link className="hover:text-navy-foreground" to="/about">About</Link></li>
            <li><Link className="hover:text-navy-foreground" to="/portfolio">Portfolio</Link></li>
            <li><Link className="hover:text-navy-foreground" to="/experience">Experience</Link></li>
            <li><Link className="hover:text-navy-foreground" to="/services">Services</Link></li>
            <li><Link className="hover:text-navy-foreground" to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-heading font-semibold text-navy-foreground">Connect</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {profile.contactLinks.map((link) => {
              const Icon = contactIcons[link.icon];
              return (
                <li key={link.label}>
                  <a
                    href={link.url}
                    aria-label={link.label}
                    {...(link.icon === "mail" ? {} : { target: "_blank", rel: "noreferrer" })}
                    className="inline-flex size-10 items-center justify-center rounded-lg border border-navy-foreground/20 text-navy-foreground transition-colors hover:bg-navy-foreground/10"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/15">
        <p className="container-page py-5 text-xs">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
