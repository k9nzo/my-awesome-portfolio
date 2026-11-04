import { describe, expect, it } from "vitest";
import { initialProjects, safeProjectLink, visibleProjects } from "@/lib/portfolio-data";

describe("portfolio owner controls", () => {
  it("hides deactivated projects from visitors", () => {
    const rows = initialProjects.map((project, index) => ({ ...project, active: index !== 0 }));
    expect(visibleProjects(rows).map(project => project.id)).not.toContain("tradehub");
    expect(visibleProjects(rows)).toHaveLength(3);
  });
  it("does not allow executable project links", () => {
    expect(safeProjectLink("javascript:alert(1)")).toBe(false);
    expect(safeProjectLink("//untrusted.example")).toBe(false);
    expect(safeProjectLink("/marketplace")).toBe(true);
    expect(safeProjectLink("https://example.com")).toBe(true);
  });
});