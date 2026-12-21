import { describe, expect, it } from "vitest";

import {
  archiveCategories,
  archiveProjects,
  featuredProjects,
  filterArchiveProjects,
  getAdjacentProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/portfolio-projects";

describe("portfolio project groups", () => {
  it("keeps three selected projects in featured work", () => {
    expect(featuredProjects).toHaveLength(3);
    expect(featuredProjects.map((project) => project.name)).toEqual([
      "Sunlite Mortgage",
      "Homeington Land Developments",
      "DocAid",
    ]);
  });

  it("keeps the remaining established projects in the archive only", () => {
    expect(archiveProjects.map((project) => project.name)).toEqual([
      "Sunlight Mortgage",
      "Sonali Bazar",
      "Red Mermaid",
      "ApplyPoint",
      "Perfume Chemical",
      "RPL Apartments",
      "Glocal",
      "Bideshe Jabo",
    ]);

    const featuredNames = new Set(featuredProjects.map((project) => project.name));
    expect(archiveProjects.some((project) => featuredNames.has(project.name))).toBe(false);
  });

  it("filters only the archive while the all-projects filter returns every archive entry", () => {
    expect(filterArchiveProjects("All projects")).toHaveLength(8);
    expect(filterArchiveProjects("Retail").map((project) => project.name)).toEqual([
      "Sonali Bazar",
    ]);
    expect(filterArchiveProjects("Wholesale").map((project) => project.name)).toEqual([
      "Red Mermaid",
    ]);
    expect(filterArchiveProjects("B2B").map((project) => project.name)).toEqual([
      "Perfume Chemical",
    ]);
    expect(filterArchiveProjects("Property").map((project) => project.name)).toEqual([
      "RPL Apartments",
    ]);
    expect(filterArchiveProjects("Consultancy").map((project) => project.name)).toEqual([
      "Sunlight Mortgage",
      "Glocal",
      "Bideshe Jabo",
    ]);
  });

  it("uses only declared archive categories", () => {
    for (const project of archiveProjects) {
      expect(archiveCategories).toContain(project.category);
    }
  });

  it("resolves every project by a unique slug", () => {
    const slugs = [...featuredProjects, ...archiveProjects].map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(getProjectBySlug("sunlite-mortgage")?.name).toBe("Sunlite Mortgage");
    expect(getProjectBySlug("sonali-bazar")?.name).toBe("Sonali Bazar");
    expect(getProjectBySlug("missing-project")).toBeUndefined();
  });

  it("ranks related projects by shared category and excludes the current one", () => {
    const glocal = archiveProjects.find((project) => project.slug === "glocal");
    expect(glocal).toBeDefined();
    if (!glocal) throw new Error("Glocal fixture missing");

    const related = getRelatedProjects(glocal);

    expect(related).toHaveLength(3);
    expect(related[0]?.name).toBe("Sunlight Mortgage");
    expect(related.map((project) => project.name)).toContain("Bideshe Jabo");
    expect(related.map((project) => project.slug)).not.toContain("glocal");
  });

  it("walks to the previous and next project in display order", () => {
    expect(getAdjacentProjects("sunlite-mortgage").previous).toBeUndefined();
    expect(getAdjacentProjects("sunlite-mortgage").next?.name).toBe("Homeington Land Developments");
    expect(getAdjacentProjects("sunlight-mortgage").previous?.name).toBe("DocAid");
    expect(getAdjacentProjects("sunlight-mortgage").next?.name).toBe("Sonali Bazar");
    expect(getAdjacentProjects("sonali-bazar").previous?.name).toBe("Sunlight Mortgage");
    expect(getAdjacentProjects("sonali-bazar").next?.name).toBe("Red Mermaid");
    expect(getAdjacentProjects("bideshe-jabo").next).toBeUndefined();
    expect(getAdjacentProjects("missing-project")).toEqual({});
  });

  it("gives every project an evidence-based case study", () => {
    for (const project of [...featuredProjects, ...archiveProjects]) {
      expect(project.caseStudy?.headline).toBeTruthy();
      expect(project.caseStudy?.gallery.length).toBeGreaterThan(0);
      expect(project.caseStudy?.needsConfirmation.length).toBeGreaterThan(0);
      // RPL has no confirmed public URL; others should expose live links.
      if (project.slug !== "rpl-apartments") {
        expect(project.caseStudy?.liveLinks.length).toBeGreaterThan(0);
      }
    }
  });
});
