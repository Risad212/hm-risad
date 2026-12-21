import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  GitBranch,
  Layers3,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  archiveFilters,
  featuredProjects,
  filterArchiveProjects,
  type ArchiveFilter,
} from "@/lib/portfolio-projects";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Case studies", href: "#case-studies" },
  { label: "Project archive", href: "#project-archive" },
  { label: "Agency partner", href: "#agency-partner" },
  { label: "Testimonials", href: "#testimonials" },
];

const standards = [
  {
    number: "01",
    title: "Clean custom code",
    text: "Purpose-built WordPress themes and maintainable PHP.",
  },
  {
    number: "02",
    title: "Accessibility standards",
    text: "Semantic markup and accessibility considered throughout.",
  },
  {
    number: "03",
    title: "OWASP security practices",
    text: "Security-minded implementation from the start.",
  },
];

const testimonials = [
  {
    quote:
      "Mohammad Risad has been a huge help in growing our web agency. His ability to take on projects independently, deliver high-quality work, and meet tight deadlines has freed up our team to focus on strategy and scaling. He’s reliable, efficient, and easy to work with — exactly what every agency needs.",
    name: "Abdul Baten",
    role: "CEO at Bongosoft",
  },
  {
    quote:
      "Working with Mohammad Risad has been a game-changer for our marketing agency. His ability to build and manage high-quality websites quickly and efficiently helped us take on more clients and scale without added stress. He’s reliable, detail-oriented, and a valuable extension of our team.",
    name: "Jakaria",
    role: "CEO at Dmarketing24",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "H M Risad — White-label WordPress development" },
      {
        name: "description",
        content:
          "Independent white-label custom WordPress development for agencies and prime contractors. 3+ years of experience building thoughtful, review-ready websites.",
      },
      { property: "og:title", content: "H M Risad — Custom WordPress development partner" },
      {
        property: "og:description",
        content:
          "An independent WordPress developer working behind the scenes with agencies and prime contractors, delivering custom builds teams can confidently review and hand over.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeArchiveFilter, setActiveArchiveFilter] = useState<ArchiveFilter>("All projects");
  const visibleArchiveProjects = filterArchiveProjects(activeArchiveFilter);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="H M Risad, home">
            <span className="grid size-9 place-items-center rounded-sm bg-primary font-mono text-xs font-medium text-primary-foreground">
              HM
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">H M Risad</span>
              <span className="mt-0.5 block font-mono text-[0.625rem] text-muted-foreground">
                WORDPRESS PARTNER
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button asChild className="hidden h-10 px-4 text-sm sm:inline-flex">
            <a href="#contact">
              Work with me <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-3 sm:px-8 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border/70 py-3 text-sm text-foreground last:border-0"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold"
              >
                Work with me <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section aria-labelledby="intro-title" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 border-b border-border pt-12 pb-8 sm:gap-12 sm:pt-20 sm:pb-16 lg:grid-cols-[minmax(0,1.45fr)_minmax(16rem,0.55fr)] lg:items-end lg:gap-16 lg:pt-24 lg:pb-20">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs text-muted-foreground sm:text-sm">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                INDEPENDENT WORDPRESS DEVELOPMENT · WHITE-LABEL PARTNER
              </p>
              <h1
                id="intro-title"
                className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.04] sm:mt-8 sm:text-6xl lg:text-7xl"
              >
                Custom WordPress builds. Quietly delivered.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Independent, white-label WordPress development for agencies and prime contractors.
                Clean custom code, careful standards, and calm delivery—under your brand.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Button asChild className="h-12 px-5">
                  <a href="#contact">
                    Work with me <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:text-muted-foreground"
                >
                  Explore case studies <ArrowDownRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>

            <aside aria-label="Delivery standards" className="hidden lg:block lg:pb-2">
              <p className="mb-4 font-mono text-xs text-muted-foreground">
                A BUILD PARTNER, NOT A BOTTLENECK
              </p>
              <ol className="grid grid-cols-3 divide-x divide-border border-y border-border sm:block sm:divide-x-0 sm:divide-y">
                {standards.map((standard) => (
                  <li
                    key={standard.number}
                    className="grid grid-cols-1 content-start gap-1 py-3 pr-2 sm:grid-cols-[2.5rem_1fr] sm:gap-3 sm:py-4"
                  >
                    <span className="hidden pt-0.5 font-mono text-xs text-muted-foreground sm:block">
                      {standard.number}
                    </span>
                    <span>
                      <span className="block text-xs font-semibold leading-5 sm:text-sm">
                        {standard.title}
                      </span>
                      <span className="mt-1 hidden text-sm leading-6 text-muted-foreground sm:block">
                        {standard.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-border py-5 font-mono text-[0.6875rem] text-muted-foreground sm:text-xs">
            <span>WORDPRESS & WOOCOMMERCE</span>
            <span>ACCESSIBILITY-FIRST</span>
            <span>PERFORMANCE-MINDED</span>
            <span>WHITE-LABEL BY DEFAULT</span>
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-10 lg:pt-24 lg:pb-16">
            <div>
              <p className="font-mono text-xs text-muted-foreground">01 / ABOUT</p>
              <h2
                id="about-title"
                className="mt-5 max-w-md text-4xl font-semibold leading-tight sm:text-5xl"
              >
                Engineering that holds up after the pitch.
              </h2>
              <div className="mt-10 flex items-end gap-4 border-t border-border pt-6">
                <span className="font-display text-7xl leading-none">3+</span>
                <span className="max-w-36 pb-1 text-sm leading-5 text-muted-foreground">
                  years building and shipping WordPress projects
                </span>
              </div>
            </div>

            <div>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                I’m Mohammad Risad, an independent developer who works behind the scenes with
                agencies and prime contractors. I turn approved direction into custom WordPress
                builds your team can confidently review, sign off and hand over.
              </p>
              <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
                My work centers on custom WordPress builds, themes, WooCommerce, Elementor and ACF,
                shaped around the content and workflows each client needs.
              </p>

              <div className="mt-9 grid gap-0 border-y border-border sm:grid-cols-2">
                <div className="border-b border-border py-5 sm:border-r sm:pr-6">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <ShieldCheck aria-hidden="true" className="size-4 text-primary" />
                    Standards, not shortcuts
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Accessibility standards, semantic markup, OWASP web security practices, and
                    performance considerations are part of the work.
                  </p>
                </div>
                <div className="py-5 sm:pl-6">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <GitBranch aria-hidden="true" className="size-4 text-primary" />
                    Review-ready workflow
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Clear Git history, considered pull requests and staging-to-production handoffs
                    that fit your existing process.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2" aria-label="Technical specialties">
                {["Custom WordPress", "Custom themes", "WooCommerce", "Elementor", "ACF"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="border border-border px-3 py-1.5 font-mono text-[0.6875rem] text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          id="case-studies"
          aria-labelledby="case-studies-title"
          className="scroll-mt-24 bg-muted/50"
        >
          <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20 sm:pb-12 lg:px-10 lg:pt-24 lg:pb-12">
            <div className="mb-10 grid gap-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-end">
              <div>
                <p className="font-mono text-xs text-muted-foreground">02 / SELECTED WORK</p>
                <h2 id="case-studies-title" className="mt-5 text-4xl font-semibold sm:text-5xl">
                  Built to do the job.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:justify-self-end">
                Three selected WordPress projects, each with a full case study covering the brief,
                build and handoff.
              </p>
            </div>

            <div>
              {featuredProjects.map((project, index) => (
                <article
                  key={project.name}
                  className="grid gap-8 border-t border-border py-8 lg:grid-cols-2 lg:gap-12 lg:py-9"
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                    {project.image ? (
                      project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${project.name} website`}
                          className="group block overflow-hidden border border-border bg-background"
                        >
                          <img
                            src={project.image}
                            alt={project.alt ?? project.name}
                            width="1440"
                            height="960"
                            loading="lazy"
                            decoding="async"
                            className="aspect-[2/1] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </a>
                      ) : (
                        <div className="overflow-hidden border border-border bg-background">
                          <img
                            src={project.image}
                            alt={project.alt ?? project.name}
                            width="1440"
                            height="960"
                            loading="lazy"
                            decoding="async"
                            className="aspect-[2/1] w-full object-cover object-top"
                          />
                        </div>
                      )
                    ) : (
                      <div className="flex aspect-[2/1] flex-col justify-end border border-border bg-background p-6 sm:p-8">
                        <p className="font-mono text-[0.6875rem] text-muted-foreground">
                          {project.coverLabel}
                        </p>
                        <p className="mt-3 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">
                          {project.name}
                        </p>
                      </div>
                    )}
                    <div className="mt-3 flex items-center justify-between gap-4 font-mono text-[0.6875rem] text-muted-foreground">
                      <span>{project.sector}</span>
                      <span>WORDPRESS / {String(index + 1).padStart(2, "0")}</span>
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-muted-foreground">
                          PROJECT {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-2 text-3xl font-semibold">{project.name}</h3>
                      </div>
                      {project.url && project.domain ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 py-1 text-sm text-muted-foreground hover:text-foreground"
                        >
                          {project.domain} <ArrowUpRight aria-hidden="true" className="size-4" />
                        </a>
                      ) : null}
                    </div>

                    <div className="mt-7 grid gap-6 sm:grid-cols-2">
                      <div>
                        <h4 className="font-mono text-[0.6875rem] text-muted-foreground">
                          THE BRIEF
                        </h4>
                        <p className="mt-2 text-sm leading-6">{project.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-mono text-[0.6875rem] text-muted-foreground">
                          THE BUILD
                        </h4>
                        <p className="mt-2 text-sm leading-6">{project.solution}</p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-border pt-5">
                      <h4 className="font-mono text-[0.6875rem] text-muted-foreground">
                        TECHNICAL NOTES
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                        {project.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-center gap-2 text-xs text-muted-foreground"
                          >
                            <Check aria-hidden="true" className="size-3.5 text-primary" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-l-2 border-accent pl-4">
                      <h4 className="font-mono text-[0.6875rem] text-muted-foreground">
                        DELIVERY VALUE
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {project.impact}
                      </p>
                    </div>

                    <Link
                      to="/projects/$slug"
                      params={{ slug: project.slug }}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium hover:text-muted-foreground"
                    >
                      Read the full case study <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-2 flex justify-end">
              <Button variant="outline" asChild>
                <a href="#project-archive">
                  View all projects <ArrowDownRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section
          id="project-archive"
          aria-labelledby="project-archive-title"
          className="scroll-mt-24"
        >
          <div className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:px-8 sm:pt-16 sm:pb-14 lg:px-10 lg:pt-20 lg:pb-16">
            <div className="grid gap-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-end">
              <div>
                <p className="font-mono text-xs text-muted-foreground">03 / PROJECT ARCHIVE</p>
                <h2 id="project-archive-title" className="mt-5 text-4xl font-semibold sm:text-5xl">
                  More work, by category.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:justify-self-end">
                Additional WordPress projects across commerce, education, property and business
                services.
              </p>
            </div>

            <div
              className="mt-7 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter project archive"
            >
              {archiveFilters.map((filter) => (
                <Button
                  key={filter}
                  type="button"
                  size="sm"
                  variant={activeArchiveFilter === filter ? "default" : "outline"}
                  aria-pressed={activeArchiveFilter === filter}
                  onClick={() => setActiveArchiveFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {visibleArchiveProjects.length} projects shown.
            </p>

            <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleArchiveProjects.map((project) => (
                <article
                  key={project.slug}
                  className="overflow-hidden border border-border bg-background"
                >
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    aria-label={`Read the ${project.name} case study`}
                    className="group block overflow-hidden"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.alt ?? project.name}
                        width="1440"
                        height="960"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] flex-col justify-end border-b border-border p-5">
                        <p className="font-mono text-[0.6875rem] text-muted-foreground">
                          {project.coverLabel}
                        </p>
                        <p className="mt-2 text-xl font-semibold">{project.name}</p>
                      </div>
                    )}
                  </Link>

                  <div className="p-5">
                    <p className="font-mono text-[0.625rem] text-muted-foreground">
                      {project.sector}
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-3">
                      <h3 className="text-xl font-semibold">
                        <Link
                          to="/projects/$slug"
                          params={{ slug: project.slug }}
                          className="hover:underline"
                        >
                          {project.name}
                        </Link>
                      </h3>
                      {project.url && project.domain ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${project.domain}`}
                          className="shrink-0 text-muted-foreground hover:text-foreground"
                        >
                          <ArrowUpRight aria-hidden="true" className="size-5" />
                        </a>
                      ) : null}
                    </div>

                    <p className="mt-4 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">
                      {project.challenge}
                    </p>

                    <Link
                      to="/projects/$slug"
                      params={{ slug: project.slug }}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium hover:text-muted-foreground"
                    >
                      View case study <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="agency-partner" aria-labelledby="partner-title" className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-16 lg:px-10 lg:pt-24 lg:pb-16">
            <div className="grid gap-8 border-b border-border pb-10 sm:grid-cols-[0.85fr_1.15fr] sm:items-end">
              <div>
                <p className="font-mono text-xs text-muted-foreground">04 / AGENCY PARTNER</p>
                <h2
                  id="partner-title"
                  className="mt-5 max-w-xl text-4xl font-semibold leading-tight sm:text-5xl"
                >
                  Extra delivery capacity. No extra noise.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:justify-self-end">
                Plug in for the work you have now, or keep a trusted developer close for the work
                coming next. Your client relationship stays yours.
              </p>
            </div>

            <div className="grid gap-0 md:grid-cols-3">
              {[
                {
                  icon: Layers3,
                  title: "Flexible capacity",
                  text: "Project-based support when deadlines tighten, or ongoing build capacity as your pipeline changes.",
                  note: "PROJECT-BASED · ONGOING",
                },
                {
                  icon: ShieldCheck,
                  title: "Fully white-label",
                  text: "I work behind the scenes under your name, follow your review process and fit into your delivery workflow.",
                  note: "NDA · GIT · PR REVIEWS",
                },
                {
                  icon: Code2,
                  title: "Easy handoffs",
                  text: "Async updates, clean staging-to-production delivery and familiar tools that slot into how your team already works.",
                  note: "SLACK · CLICKUP · JIRA · LOOM",
                },
              ].map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <article
                    key={benefit.title}
                    className={`border-b border-border py-7 md:border-b-0 md:py-9 ${
                      index > 0 ? "md:border-l md:pl-7 md:ml-7" : "md:pr-7"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-5 text-primary" />
                    <h3 className="mt-5 text-xl font-semibold">{benefit.title}</h3>
                    <p className="mt-3 min-h-20 text-sm leading-6 text-muted-foreground">
                      {benefit.text}
                    </p>
                    <p className="mt-5 font-mono text-[0.625rem] text-muted-foreground">
                      {benefit.note}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                A seamless extension of your team.
              </span>
              <span className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-primary" /> Staging to production
              </span>
              <span className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-primary" /> Clear progress updates
              </span>
              <span className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-primary" /> You own the client
                relationship
              </span>
            </div>
          </div>
        </section>

        <section
          id="testimonials"
          aria-labelledby="testimonials-title"
          className="scroll-mt-24 bg-muted/50"
        >
          <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-16 lg:px-10 lg:pt-24 lg:pb-16">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="font-mono text-xs text-muted-foreground">05 / KIND WORDS</p>
                <h2 id="testimonials-title" className="mt-5 text-4xl font-semibold sm:text-5xl">
                  A partner teams trust.
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-foreground">FROM AGENCY LEADERS</span>
            </div>

            <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <figure key={testimonial.name} className="border-t border-border pt-6">
                  <blockquote className="text-lg leading-8 sm:text-xl">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-7 flex items-center justify-between gap-4 border-t border-border pt-4">
                    <span className="text-sm font-semibold">{testimonial.name}</span>
                    <span className="text-sm text-muted-foreground">{testimonial.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="scroll-mt-24 bg-primary text-primary-foreground"
        >
          <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20 sm:pb-12 lg:px-10 lg:pt-24 lg:pb-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-xs text-primary-foreground/65">06 / DIRECT CONNECT</p>
                <h2
                  id="contact-title"
                  className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl"
                >
                  Have a project to build?
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-primary-foreground/75">
                  Tell me what you’re working on. We can talk through the brief, the timeline and
                  where an extra pair of hands would help.
                </p>
              </div>
              <div className="flex flex-col items-start gap-4 lg:pb-1">
                <span className="mb-5 inline-flex items-center gap-2 border border-primary-foreground/20 px-3 py-2 text-xs text-primary-foreground/85">
                  <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                  Available for agency overflow &amp; WordPress builds
                </span>
                <Button
                  asChild
                  className="h-12 bg-accent px-5 text-accent-foreground hover:bg-accent/90"
                >
                  <a href="mailto:hafez.risad@gmail.com">
                    hafez.risad@gmail.com <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-16 flex flex-col gap-5 border-t border-primary-foreground/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-primary-foreground/65">
                White-label work. Clear communication. Clean handoffs.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <a
                  href="mailto:hafez.risad@gmail.com"
                  className="text-primary-foreground/75 hover:text-primary-foreground"
                >
                  Email directly
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary px-5 pb-7 text-primary-foreground sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-primary-foreground/20 pt-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} H M Risad</span>
          <span>Independent WordPress development · Working worldwide</span>
        </div>
      </footer>
    </div>
  );
}
