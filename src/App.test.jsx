import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { FEATURED, EARLIER } from "./data/projects";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

describe("home page", () => {
  it("links every featured project to its case study", () => {
    renderAt("/");
    for (const p of FEATURED) {
      expect(screen.getByRole("link", { name: p.title })).toHaveAttribute("href", `/work/${p.slug}`);
    }
  });

  it("opens earlier work in a new tab safely", () => {
    renderAt("/");
    for (const p of EARLIER) {
      const live = screen.getByRole("link", { name: `${p.title} live site` });
      expect(live).toHaveAttribute("href", p.link);
      expect(live).toHaveAttribute("target", "_blank");
      expect(live.getAttribute("rel")).toContain("noopener");
    }
  });

  it("has one h1 and labelled form fields", () => {
    renderAt("/");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("type", "email");
    expect(screen.getByLabelText(/message/i).tagName).toBe("TEXTAREA");
  });

  it("turns the contact form into a pre-filled email", () => {
    const location = { href: "" };
    vi.stubGlobal("location", location);
    renderAt("/");
    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "ada@example.com" } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: "Hello there" } });
    fireEvent.submit(screen.getByRole("button", { name: /send message/i }).closest("form"));
    expect(location.href).toMatch(/^mailto:/);
    expect(decodeURIComponent(location.href)).toContain("Portfolio enquiry from Ada");
    expect(decodeURIComponent(location.href)).toContain("Hello there");
    vi.unstubAllGlobals();
  });
});

describe("case study pages", () => {
  it.each(FEATURED.map((p) => [p.slug, p]))("renders /work/%s", (slug, p) => {
    renderAt(`/work/${slug}`);
    expect(screen.getByRole("heading", { level: 1, name: p.title })).toBeInTheDocument();
    const highlights = screen.getByRole("heading", { name: /engineering highlights/i }).closest("section");
    expect(within(highlights).getAllByRole("listitem")).toHaveLength(p.highlights.length);
    expect(screen.getByRole("link", { name: /all work/i })).toHaveAttribute("href", "/#projects");
  });

  it("shows a 404 for an unknown slug or path", () => {
    renderAt("/work/nope");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/doesn't exist/i);
    renderAt("/some/where");
    expect(screen.getAllByRole("heading", { level: 1 }).at(-1)).toHaveTextContent(/doesn't exist/i);
  });
});
