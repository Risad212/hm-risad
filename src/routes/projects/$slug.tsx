import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  type PortfolioCaseStudy,
  type PortfolioProject,
  getAdjacentProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/portfolio-projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);

    if (!project) {
      throw notFound();
    }

    return {
      project,
      related: getRelatedProjects(project),
      adjacent: getAdjacentProjects(project.slug),
    };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const title = project?.caseStudy
      ? project.caseStudy.seoTitle
      : project
        ? `${project.name} — Case study — H M Risad`
        : "Case study — H M Risad";
    const description = project?.caseStudy
      ? project.caseStudy.seoDescription
      : project
        ? `${project.name}: ${project.challenge}`
        : "White-label WordPress case study by H M Risad.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: ProjectDetail,
});

const buildSteps = [
  {
    label: "01",
    title: "Brief & direction",
    copy: "Aligned on the approved direction, reference material and content requirements before the build started.",
  },
  {
    label: "02",
    title: "WordPress build",
    copy: "Implemented the page structure, responsive layouts and reusable content patterns in WordPress.",
  },
  {
    label: "03",
    title: "Review & handover",
    copy: "Quality checks, revisions and a clean handover so the site could move into launch and ongoing care.",
  },
];

function getPlatformLabel(project: PortfolioProject) {
  if (project.specs.includes("WooCommerce")) return "WooCommerce store";
  if (project.specs.includes("Elementor")) return "WordPress + Elementor";
  return "WordPress";
}

function CaseStudySections({ caseStudy }: { caseStudy: PortfolioCaseStudy }) {
  const sectionHeadingClass = "font-mono text-[0.6875rem] text-muted-foreground";
  const bodyClass = "mt-3 text-base leading-7";
  const mutedClass = "mt-3 text-sm leading-6 text-muted-foreground";

  return (
    <>
      <section aria-labelledby="cs-overview-title">
        <h2 id="cs-overview-title" className={sectionHeadingClass}>
          02 — PROJECT OVERVIEW
        </h2>
        {caseStudy.overview.map((paragraph) => (
          <p key={paragraph} className={bodyClass}>
            {paragraph}
          </p>
        ))}
      </section>

      <section aria-labelledby="cs-challenge-title" className="mt-8 border-t border-border pt-6">
        <h2 id="cs-challenge-title" className={sectionHeadingClass}>
          03 — THE CHALLENGE
        </h2>
        <ul className="mt-3 space-y-2">
          {caseStudy.challengePoints.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm leading-6">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className={mutedClass}>{caseStudy.challengeNote}</p>
      </section>

      <section aria-labelledby="cs-approach-title" className="mt-8 border-t border-border pt-6">
        <h2 id="cs-approach-title" className={sectionHeadingClass}>
          04 — MY APPROACH
        </h2>
        {caseStudy.approach.map((paragraph) => (
          <p key={paragraph} className={bodyClass}>
            {paragraph}
          </p>
        ))}
      </section>

      <section aria-labelledby="cs-solution-title" className="mt-8 border-t border-border pt-6">
        <h2 id="cs-solution-title" className={sectionHeadingClass}>
          05 — SOLUTION & FEATURES
        </h2>
        <div className="mt-4 space-y-6">
          {caseStudy.featureGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <ul className="mt-2 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="cs-tech-title" className="mt-8 border-t border-border pt-6">
        <h2 id="cs-tech-title" className={sectionHeadingClass}>
          06 — TECHNICAL IMPLEMENTATION
        </h2>
        <p className={mutedClass}>Observed on the live site:</p>
        <ul className="mt-2 space-y-2">
          {caseStudy.liveTech.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-6">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className={mutedClass}>{caseStudy.personalTechNote}</p>
      </section>

      <section
        aria-labelledby="cs-implementation-title"
        className="mt-8 border-t border-border pt-6"
      >
        <h2 id="cs-implementation-title" className={sectionHeadingClass}>
          07 — CHALLENGES & PROBLEM SOLVING
        </h2>
        <ul className="mt-3 space-y-2">
          {caseStudy.implementationNotes.map((note) => (
            <li key={note} className="flex items-start gap-2 text-sm leading-6">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cs-results-title" className="mt-8 border-t border-border pt-6">
        <h2 id="cs-results-title" className={sectionHeadingClass}>
          08 — RESULTS & DELIVERABLES
        </h2>
        <ul className="mt-3 space-y-2">
          {caseStudy.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-6">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="cs-confirmation-title"
        className="mt-8 border border-border bg-muted/40 p-5"
      >
        <h2 id="cs-confirmation-title" className={sectionHeadingClass}>
          INFORMATION REQUIRING CONFIRMATION
        </h2>
        <p className={mutedClass}>
          This case study only claims work supported by evidence. The following points need the
          developer&apos;s confirmation before they can be stated as fact:
        </p>
        <ul className="mt-3 space-y-2">
          {caseStudy.needsConfirmation.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-6">
              <span aria-hidden="true" className="mt-1 font-mono text-xs text-muted-foreground">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cs-showcase-title" className="mt-8 border-t border-border pt-6">
        <h2 id="cs-showcase-title" className={sectionHeadingClass}>
          09 — FINAL WEBSITE SHOWCASE
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {caseStudy.gallery.map((image) => (
            <figure key={image.src}>
              <img
                src={image.src}
                alt={image.alt}
                width="1440"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full border border-border object-cover object-center"
              />
              <figcaption className="mt-2 font-mono text-[0.625rem] leading-4 text-muted-foreground">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mt-6 text-sm font-semibold">Explore the live website</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {caseStudy.liveLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-sm hover:border-foreground/40"
              >
                {link.label} <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function ProjectDetail() {
  const { project, related, adjacent } = Route.useLoaderData();
  const platform = getPlatformLabel(project);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-5 px-5 sm:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="H M Risad, home">
            <span className="grid size-9 place-items-center rounded-sm bg-primary font-mono text-xs font-medium text-primary-foreground">
              HM
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">H M Risad</span>
              <span className="mt-0.5 block font-mono text-[0.625rem] text-muted-foreground">
                WORDPRESS PARTNER
              </span>
            </span>
          </Link>
          <Link
            to="/"
            hash="project-archive"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to portfolio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/" hash="project-archive" className="hover:text-foreground">
                PROJECTS
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {project.name.toUpperCase()}
            </li>
          </ol>
        </nav>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="font-mono text-xs text-muted-foreground">CASE STUDY</p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{project.name}</h1>
            {project.caseStudy ? (
              <p className="mt-3 max-w-xl text-lg leading-7 text-muted-foreground">
                {project.caseStudy.headline}
              </p>
            ) : null}
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              {project.sector}
              {project.category ? ` · ${project.category}` : ""}
            </p>
          </div>
          {project.url && project.domain ? (
            <Button variant="outline" asChild>
              <a href={project.url} target="_blank" rel="noreferrer">
                Visit {project.domain} <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </div>

        <figure className="mt-8">
          {project.image ? (
            <img
              src={project.image}
              alt={project.alt ?? project.name}
              width="1440"
              height="960"
              className="aspect-[2/1] w-full border border-border object-cover object-top"
            />
          ) : (
            <div className="flex aspect-[2/1] flex-col justify-end border border-border bg-background p-6 sm:p-8">
              <p className="font-mono text-[0.6875rem] text-muted-foreground">
                {project.coverLabel}
              </p>
              <p className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
                {project.name}
              </p>
            </div>
          )}
          <figcaption className="mt-2 font-mono text-[0.625rem] text-muted-foreground">
            {project.coverLabel} — homepage overview
          </figcaption>
        </figure>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
          <article>
            {project.caseStudy ? (
              <CaseStudySections caseStudy={project.caseStudy} />
            ) : (
              <>
                <section aria-labelledby="brief-title">
                  <h2 id="brief-title" className="font-mono text-[0.6875rem] text-muted-foreground">
                    THE BRIEF
                  </h2>
                  <p className="mt-3 text-base leading-7">{project.challenge}</p>
                </section>

                <section aria-labelledby="build-title" className="mt-8 border-t border-border pt-6">
                  <h2 id="build-title" className="font-mono text-[0.6875rem] text-muted-foreground">
                    THE BUILD
                  </h2>
                  <p className="mt-3 text-base leading-7">{project.solution}</p>
                </section>

                <section
                  aria-labelledby="delivery-title"
                  className="mt-8 border-l-2 border-accent pl-4"
                >
                  <h2
                    id="delivery-title"
                    className="font-mono text-[0.6875rem] text-muted-foreground"
                  >
                    DELIVERY VALUE
                  </h2>
                  <p className="mt-2 text-base leading-7">{project.impact}</p>
                </section>

                <section aria-labelledby="scope-title" className="mt-8 border-t border-border pt-6">
                  <h2 id="scope-title" className="font-mono text-[0.6875rem] text-muted-foreground">
                    SCOPE OF WORK
                  </h2>
                  <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {project.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2 text-sm leading-6">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  aria-labelledby="process-title"
                  className="mt-8 border-t border-border pt-6"
                >
                  <h2
                    id="process-title"
                    className="font-mono text-[0.6875rem] text-muted-foreground"
                  >
                    HOW THE BUILD RAN
                  </h2>
                  <ol className="mt-4 space-y-5">
                    {buildSteps.map((step) => (
                      <li key={step.label} className="flex gap-4">
                        <span className="font-mono text-xs text-muted-foreground">
                          {step.label}
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold">{step.title}</h3>
                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {step.copy}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              </>
            )}
          </article>

          <aside className="border border-border p-5 lg:sticky lg:top-24">
            <h2 className="font-mono text-[0.6875rem] text-muted-foreground">AT A GLANCE</h2>
            <dl className="mt-4 space-y-4 text-sm">
              {project.caseStudy ? (
                <>
                  <div>
                    <dt className="font-mono text-[0.625rem] text-muted-foreground">INDUSTRY</dt>
                    <dd className="mt-1">{project.caseStudy.industry}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.625rem] text-muted-foreground">COUNTRY</dt>
                    <dd className="mt-1">{project.caseStudy.country}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.625rem] text-muted-foreground">
                      PROJECT TYPE
                    </dt>
                    <dd className="mt-1">{project.caseStudy.projectCategory}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.625rem] text-muted-foreground">ROLE</dt>
                    <dd className="mt-1">{project.caseStudy.role}</dd>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <dt className="font-mono text-[0.625rem] text-muted-foreground">SECTOR</dt>
                    <dd className="mt-1">{project.sector}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.625rem] text-muted-foreground">CATEGORY</dt>
                    <dd className="mt-1">{project.category ?? "Selected work"}</dd>
                  </div>
                </>
              )}
              <div>
                <dt className="font-mono text-[0.625rem] text-muted-foreground">PLATFORM</dt>
                <dd className="mt-1">{platform}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] text-muted-foreground">LIVE SITE</dt>
                <dd className="mt-1">
                  {project.url && project.domain ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                    >
                      {project.domain} <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  ) : (
                    "Not publicly linked"
                  )}
                </dd>
              </div>
            </dl>
            <Button asChild className="mt-5 w-full">
              <Link to="/" hash="contact">
                Start a project <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </aside>
        </div>

        <section aria-labelledby="related-title" className="mt-14 border-t border-border pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="related-title" className="font-mono text-[0.6875rem] text-muted-foreground">
              RELATED WORK
            </h2>
            <Link
              to="/"
              hash="project-archive"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              View all projects <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/projects/$slug"
                params={{ slug: item.slug }}
                className="group block border border-border bg-background transition-colors hover:border-foreground/40"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.alt ?? item.name}
                    width="1440"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full border-b border-border object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[16/10] items-end border-b border-border p-4">
                    <span className="font-mono text-[0.625rem] text-muted-foreground">
                      {item.coverLabel}
                    </span>
                  </div>
                )}
                <div className="p-4">
                  <p className="font-mono text-[0.625rem] text-muted-foreground">{item.sector}</p>
                  <p className="mt-1 flex items-center justify-between gap-2 text-sm font-semibold">
                    {item.name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <nav
          aria-label="Project navigation"
          className="mt-10 grid gap-4 border-t border-border pt-6 sm:grid-cols-2"
        >
          {adjacent.previous ? (
            <Link
              to="/projects/$slug"
              params={{ slug: adjacent.previous.slug }}
              className="group border border-border p-4 hover:border-foreground/40"
            >
              <span className="font-mono text-[0.625rem] text-muted-foreground">
                PREVIOUS PROJECT
              </span>
              <span className="mt-2 flex items-center gap-2 text-sm font-semibold">
                <ArrowLeft
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5"
                />
                {adjacent.previous.name}
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {adjacent.next ? (
            <Link
              to="/projects/$slug"
              params={{ slug: adjacent.next.slug }}
              className="group border border-border p-4 text-left hover:border-foreground/40 sm:text-right"
            >
              <span className="font-mono text-[0.625rem] text-muted-foreground">NEXT PROJECT</span>
              <span className="mt-2 flex items-center gap-2 text-sm font-semibold sm:justify-end">
                {adjacent.next.name}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ) : null}
        </nav>

        <section
          aria-labelledby="cta-title"
          className="mt-10 flex flex-col gap-5 border border-border bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-mono text-[0.625rem] opacity-80">AVAILABLE FOR PROJECTS</p>
            <h2 id="cta-title" className="mt-2 text-xl font-semibold">
              Have something similar in mind?
            </h2>
          </div>
          <Button asChild variant="secondary">
            <Link to="/" hash="contact">
              Work with me <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </main>
    </div>
  );
}
