import { describe, expect, it } from "vitest";
import { portfolioPhotoPath, portfolioPhotoUrl } from "../lib/portfolio-photos";
import { isPublishedPhoto, photoPath } from "../../supabase/functions/portfolio-photo/access";

const url = portfolioPhotoUrl("https://example.com", "portrait.jpg");
describe("portfolio photo publication", () => {
  it("serves only a currently published photo", () => {
    expect(isPublishedPhoto("portrait.jpg", [url])).toBe(true);
    expect(isPublishedPhoto("other.jpg", [url])).toBe(false);
  });
  it("revokes the same URL once a project is hidden or removed", () => {
    const project = { active: true, image: url };
    const published = () => project.active ? [project.image] : [];
    expect(isPublishedPhoto("portrait.jpg", published())).toBe(true);
    project.active = false;
    expect(isPublishedPhoto("portrait.jpg", published())).toBe(false);
    project.active = true;
    expect(isPublishedPhoto("portrait.jpg", published())).toBe(true);
    project.image = "";
    expect(isPublishedPhoto("portrait.jpg", published())).toBe(false);
  });
  it("revokes a removed portrait", () => {
    expect(isPublishedPhoto("portrait.jpg", [url])).toBe(true);
    expect(isPublishedPhoto("portrait.jpg", [null])).toBe(false);
  });
  it("rejects traversal and arbitrary object paths", () => {
    expect(photoPath("https://example.com/functions/v1/portfolio-photo?path=../secret.jpg")).toBeNull();
    expect(portfolioPhotoPath("https://example.com/functions/v1/portfolio-photo?path=folder/secret.jpg")).toBeNull();
  });
  it("extracts legacy photo paths only for cleanup, not publication", () => {
    const old = "https://example.com/storage/v1/object/sign/portfolio-photos/portrait.jpg?token=old";
    expect(portfolioPhotoPath(old)).toBe("portrait.jpg");
    expect(photoPath(old)).toBeNull();
    expect(isPublishedPhoto("portrait.jpg", [old])).toBe(false);
  });
});