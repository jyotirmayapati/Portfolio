import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { FEATURED, EARLIER } from "./data/projects";
import { PROFESSIONAL, SOLO_PROJECTS } from "./data/resume";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

const fillContactForm = ({ name = "Ada", email = "ada@example.com", message = "Hello there, nice site" } = {}) => {
  fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: name } });
  fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: email } });
  fireEvent.change(screen.getByLabelText(/^message/i), { target: { value: message } });
};

const submitContactForm = () => fireEvent.submit(screen.getByRole("button", { name: /send message/i }).closest("form"));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("home page", () => {
  it("links every featured project to its case study", () => {
    renderAt("/");
    const work = screen.getByRole("region", { name: /selected projects/i });
    for (const p of FEATURED) {
      expect(within(work).getByRole("link", { name: p.title })).toHaveAttribute("href", `/work/${p.slug}`);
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

  it("has one h1, a labelled region per section, and labelled form fields", () => {
    renderAt("/");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const name of [/love to use/i, /professional work/i, /selected projects/i, /work with/i, /build something together/i]) {
      expect(screen.getByRole("region", { name })).toBeInTheDocument();
    }
    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("type", "email");
    expect(screen.getByLabelText(/^message/i).tagName).toBe("TEXTAREA");
  });

  it("shows professional work with a link to the full resume", () => {
    renderAt("/");
    const experience = screen.getByRole("region", { name: /professional work/i });
    for (const product of PROFESSIONAL) {
      expect(within(experience).getByRole("heading", { level: 3, name: product.title })).toBeInTheDocument();
    }
    expect(within(experience).getByRole("link", { name: /full resume/i })).toHaveAttribute("href", "/resume");
  });

  it("links skills to where they were used instead of rating them", () => {
    renderAt("/");
    const skills = screen.getByRole("region", { name: /work with/i });
    expect(within(skills).queryByText(/expert|proficient|intermediate/i)).toBeNull();
    const threeJs = within(skills).getByRole("list", { name: /three\.js \/ webgl used in/i });
    expect(within(threeJs).getByRole("link", { name: "Hiperstructures" })).toHaveAttribute("href", "/work/hiperstructures");
  });

  it("has a mobile menu that opens as a dialog", async () => {
    renderAt("/");
    // The button only shows on narrow screens (jsdom applies the desktop media query),
    // so find it by its label rather than its role
    const button = screen.getByLabelText(/open menu/i, { selector: "button" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    const menu = await screen.findByRole("dialog", { name: /menu/i });
    expect(within(menu).getByRole("link", { name: /work/i })).toHaveAttribute("href", "/#projects");
  });
});

describe("contact form", () => {
  it("shows inline errors and focuses the first invalid field", () => {
    const location = { href: "" };
    vi.stubGlobal("location", location);
    renderAt("/");
    fillContactForm({ name: "", email: "not-an-email", message: "hi" });
    submitContactForm();

    const name = screen.getByLabelText(/your name/i);
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription(/enter your name/i);
    expect(screen.getByLabelText(/email address/i)).toHaveAccessibleDescription(/doesn't look right/i);
    expect(screen.getByLabelText(/^message/i)).toHaveAccessibleDescription(/at least 10 characters/i);
    expect(document.activeElement).toBe(name);
    expect(location.href).toBe("");
  });

  it("falls back to a pre-filled email when no form backend is configured", () => {
    const location = { href: "" };
    vi.stubGlobal("location", location);
    renderAt("/");
    fillContactForm();
    submitContactForm();
    expect(location.href).toMatch(/^mailto:jyotirmayapati70@gmail\.com/);
    expect(decodeURIComponent(location.href)).toContain("Portfolio enquiry from Ada");
    expect(screen.getByRole("heading", { name: /email app should be open/i })).toBeInTheDocument();
  });

  it("posts to Formspree when configured and confirms", async () => {
    vi.stubEnv("VITE_FORMSPREE_ID", "test123");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    renderAt("/");
    fillContactForm();
    submitContactForm();
    expect(await screen.findByRole("heading", { name: /thanks, ada/i })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("https://formspree.io/f/test123", expect.objectContaining({ method: "POST" }));
  });

  it("keeps the message and explains when sending fails", async () => {
    vi.stubEnv("VITE_FORMSPREE_ID", "test123");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    renderAt("/");
    fillContactForm();
    submitContactForm();
    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't be sent/i);
    expect(screen.getByLabelText(/^message/i)).toHaveValue("Hello there, nice site");
  });
});

describe("command menu", () => {
  it("opens with Ctrl+K, filters, and navigates with the keyboard", async () => {
    renderAt("/");
    act(() => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });
    const input = await screen.findByRole("combobox", { name: /search/i });
    fireEvent.change(input, { target: { value: "hiper" } });

    const options = screen.getAllByRole("option");
    expect(options[0]).toHaveTextContent("Hiperstructures");
    expect(options[0]).toHaveAttribute("aria-selected", "true");
    expect(input).toHaveAttribute("aria-activedescendant", options[0].id);

    fireEvent.keyDown(input, { key: "Enter" });
    expect(await screen.findByRole("heading", { level: 1, name: "Hiperstructures" }, { timeout: 3000 })).toBeInTheDocument();
  });

  it("says so when nothing matches", async () => {
    renderAt("/");
    act(() => {
      fireEvent.keyDown(window, { key: "k", metaKey: true });
    });
    fireEvent.change(await screen.findByRole("combobox"), { target: { value: "zzzz" } });
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getByText(/no results/i)).toBeInTheDocument();
  });
});

describe("case study pages", () => {
  // Pages other than the home page load on demand, so these tests wait for them to appear
  it.each(FEATURED.map((p) => [p.slug, p]))("renders /work/%s", async (slug, p) => {
    renderAt(`/work/${slug}`);
    expect(await screen.findByRole("heading", { level: 1, name: p.title })).toBeInTheDocument();
    const highlights = screen.getByRole("heading", { name: /engineering highlights/i }).closest("section");
    expect(within(highlights).getAllByRole("listitem")).toHaveLength(p.highlights.length);
    expect(screen.getByRole("link", { name: /all work/i })).toHaveAttribute("href", "/#projects");
    // Contents bar links to every section on the page
    const contents = screen.getByRole("navigation", { name: /case study sections/i });
    for (const link of within(contents).getAllByRole("link")) {
      expect(document.getElementById(link.getAttribute("href").slice(1))).not.toBeNull();
    }
  });

  it("walks through the Report Explainer pipeline step by step", async () => {
    const project = FEATURED.find((p) => p.flow);
    renderAt(`/work/${project.slug}`);
    const walkthrough = await screen.findByRole("region", { name: project.flow.heading });
    for (const step of project.flow.steps) {
      expect(within(walkthrough).getByRole("heading", { level: 3, name: step.title })).toBeInTheDocument();
    }
  });

  it("shows a 404 for an unknown slug or path", async () => {
    const first = renderAt("/work/nope");
    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(/doesn't exist/i);
    first.unmount();
    renderAt("/some/where");
    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(/doesn't exist/i);
  });
});

describe("styleguide", () => {
  it("renders the tokens and passing contrast checks", async () => {
    renderAt("/styleguide");
    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(/system behind this site/i);
    expect(screen.queryByText(/^Fail/)).toBeNull();
    expect(screen.getAllByText(/^Pass/).length).toBeGreaterThan(0);
  });
});

describe("resume", () => {
  it("lists every role and project, links to the case studies, and can be printed", async () => {
    const print = vi.fn();
    vi.stubGlobal("print", print);
    renderAt("/resume");
    expect(await screen.findByRole("heading", { level: 1, name: "Jyotirmaya Pati" })).toBeInTheDocument();
    for (const entry of [...PROFESSIONAL, ...SOLO_PROJECTS]) {
      const heading = screen.getByRole("heading", { level: 3, name: entry.title });
      expect(within(heading.closest("article")).getAllByRole("listitem")).toHaveLength(entry.bullets.length);
    }
    const caseStudies = screen.getAllByRole("link", { name: /case study/i }).map((a) => a.getAttribute("href"));
    expect(caseStudies).toEqual(FEATURED.map((p) => `/work/${p.slug}`));
    fireEvent.click(screen.getByRole("button", { name: /print or save as pdf/i }));
    expect(print).toHaveBeenCalledOnce();
  });

  it("gives an email address but no phone number", async () => {
    renderAt("/resume");
    const page = (await screen.findByRole("heading", { level: 1 })).closest("article");
    expect(within(page).getByRole("link", { name: /@gmail\.com/ })).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
    expect(page.textContent).not.toMatch(/\+91|\d{5} ?\d{5}/);
  });
});
