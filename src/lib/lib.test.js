import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";
import { PAGES, metaFor, renderMetaTags } from "./meta";
import { COLOR_TOKENS, CONTRAST_CHECKS } from "../theme/Theme";
import { FEATURED } from "../data/projects";
import { scoreMatch } from "../components/CommandMenuDialog";
import { parseCountable } from "../components/case/CountUp";
import { validate } from "../components/Contact";

describe("colour contrast", () => {
  it("matches known WCAG values", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
    expect(contrastRatio("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });

  it.each(["light", "dark"])("every required pair passes in %s mode", (mode) => {
    for (const { fg, bg, min } of CONTRAST_CHECKS) {
      const ratio = contrastRatio(COLOR_TOKENS[fg][mode], COLOR_TOKENS[bg][mode]);
      expect(ratio, `${fg} on ${bg} (${mode})`).toBeGreaterThanOrEqual(min);
    }
  });
});

describe("page meta", () => {
  it("has a page for home, every case study, the resume and the styleguide", () => {
    expect(PAGES.map((p) => p.path)).toEqual(["/", ...FEATURED.map((p) => `/work/${p.slug}`), "/resume", "/styleguide"]);
  });

  it("escapes HTML and uses absolute image URLs", () => {
    const tags = renderMetaTags(metaFor("/"));
    expect(tags).toContain("Frontend &amp; Full-Stack");
    expect(tags).toMatch(/og:image" content="https:\/\/[^"]+\/og\/home\.png"/);
  });
});

describe("command menu matching", () => {
  it("ranks prefix over word start over substring over letters in order", () => {
    expect(scoreMatch("Hiperstructures", "hip")).toBe(4);
    expect(scoreMatch("Copy email address", "email")).toBe(3);
    expect(scoreMatch("Hiperstructures", "struct")).toBe(2);
    expect(scoreMatch("Report Explainer", "rptx")).toBe(1);
    expect(scoreMatch("Report Explainer", "xyz")).toBe(0);
  });
});

describe("count-up stats", () => {
  it("counts only plain whole numbers", () => {
    expect(parseCountable("256")).toEqual({ prefix: "", target: 256, suffix: "", grouped: false });
    expect(parseCountable("1,300+")).toEqual({ prefix: "", target: 1300, suffix: "+", grouped: true });
    expect(parseCountable("≤ 6")).toEqual({ prefix: "≤ ", target: 6, suffix: "", grouped: false });
    expect(parseCountable("~170k")).toEqual({ prefix: "~", target: 170, suffix: "k", grouped: false });
    expect(parseCountable("~$0.001")).toBeNull();
    expect(parseCountable("2 × 8")).toBeNull();
    expect(parseCountable("5.5k")).toBeNull();
  });
});

describe("contact validation", () => {
  it("accepts a complete message", () => {
    expect(validate({ name: "Ada", email: "ada@example.com", message: "Hello there" })).toEqual({});
  });

  it("explains each problem", () => {
    const errors = validate({ name: " ", email: "ada@", message: "short" });
    expect(Object.keys(errors)).toEqual(["name", "email", "message"]);
  });
});
