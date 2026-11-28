import { describe, expect, it } from "vitest";
import { pageTitle, site } from "./site";

describe("pageTitle", () => {
  it("returns the site name when no title is given", () => {
    expect(pageTitle()).toBe(site.name);
  });

  it("appends the site name to a page title", () => {
    expect(pageTitle("About")).toBe(`About · ${site.name}`);
  });
});
