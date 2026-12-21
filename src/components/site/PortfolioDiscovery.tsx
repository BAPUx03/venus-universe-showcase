import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { PUBLISHED_PROJECTS } from "@/lib/seo/venusProjects";

const LOCATIONS = [
  { to: "/locations/nehrunagar", label: "Nehru Nagar" },
  { to: "/locations/bodakdev", label: "Bodakdev" },
  { to: "/locations/naranpura", label: "Naranpura" },
  { to: "/locations/shela", label: "Shela" },
] as const;

const CONFIGURATIONS = [
  { to: "/3-bhk-ahmedabad", label: "3 BHK" },
  { to: "/luxury-4bhk-ahmedabad", label: "4 BHK" },
  { to: "/luxury-5bhk-ahmedabad", label: "5 BHK" },
] as const;

export function PortfolioDiscovery() {
  return (
    <section
      className="border-y border-white/5 bg-charcoal py-16 md:py-20"
      aria-labelledby="portfolio-discovery-heading"
    >
      <div className="container-luxe">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="eyebrow">Beyond the flagship</p>
            <h2
              id="portfolio-discovery-heading"
              className="mt-3 font-display text-3xl text-ivory md:text-4xl"
            >
              Explore Venus projects across Ahmedabad
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Keep The Universe as your central Ahmedabad benchmark, or compare other published
              Venus projects by configuration, location and possession status.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-gold hover:text-ivory"
          >
            View all projects <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PUBLISHED_PROJECTS.map((project) => (
            <Link
              key={project.slug}
              to={("/projects/" + project.slug) as never}
              className="group border border-white/10 bg-background/55 p-5 hover:border-gold/50"
            >
              <p className="text-[11px] uppercase tracking-wider text-gold">{project.status}</p>
              <h3 className="mt-2 font-display text-xl text-ivory group-hover:text-gold">
                {project.name}
              </h3>
              <p className="mt-3 flex gap-2 text-xs leading-relaxed text-muted-foreground">
                <MapPin size={13} className="mt-0.5 shrink-0" />
                {project.area}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {project.configurations.join(" · ")}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ivory">
              Explore by configuration
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {CONFIGURATIONS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to as never}
                  className="inline-flex min-h-11 items-center border border-white/15 px-5 text-sm text-ivory hover:border-gold hover:text-gold"
                >
                  {item.label} in Ahmedabad
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ivory">
              Explore by location
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {LOCATIONS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to as never}
                  className="inline-flex min-h-11 items-center border border-white/15 px-5 text-sm text-ivory hover:border-gold hover:text-gold"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
