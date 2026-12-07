import { describe, expect, it } from "vitest";

import {
  archiveProjects,
  featuredProjects,
  filterArchiveProjects,
} from "@/lib/portfolio-projects";

describe("portfolio project groups", () => {
  it("keeps exactly three selected projects in featured work", () => {
    expect(featuredProjects).toHaveLength(3);
    expect(featuredProjects.map((project) => project.name)).toEqual([
      "Sunlight Mortgage",
      "DocAid",
      "Sonali Bazar",
    ]);
  });

  it("keeps the remaining established projects in the archive only", () => {
    expect(archiveProjects.map((project) => project.name)).toEqual([
      "Red Mermaid",
      "ApplyPoint",
      "Perfume Chemical",
      "RPL Apartments",
      "Homeington Land Developments",
      "Glocal",
      "Bideshe Jabo",
    ]);

    const featuredNames = new Set(featuredProjects.map((project) => project.name));
    expect(archiveProjects.some((project) => featuredNames.has(project.name))).toBe(false);
  });

  it("filters only the archive while the all-projects filter returns every archive entry", () => {
    expect(filterArchiveProjects("All projects")).toHaveLength(7);
    expect(filterArchiveProjects("Wholesale").map((project) => project.name)).toEqual([
      "Red Mermaid",
    ]);
    expect(filterArchiveProjects("B2B").map((project) => project.name)).toEqual([
      "Perfume Chemical",
    ]);
    expect(filterArchiveProjects("Property").map((project) => project.name)).toEqual([
      "RPL Apartments",
      "Homeington Land Developments",
    ]);
  });
});