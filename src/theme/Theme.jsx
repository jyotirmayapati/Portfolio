import { extendTheme } from "@chakra-ui/react";

// Raw values for each colour token. The styleguide page reads these to show
// swatches and work out contrast ratios, so this is the single source of truth.
export const COLOR_TOKENS = {
  "bg.canvas": { light: "#f8f7f4", dark: "#0a0a0a", note: "Page background" },
  "bg.alt": { light: "#f2f1ee", dark: "#080808", note: "Alternate section background" },
  "fg.default": { light: "#0c0c0c", dark: "#f5f5f5", note: "Headings and primary text" },
  "fg.body": { light: "#4a4a4a", dark: "#c0c0c0", note: "Secondary text in lists" },
  "fg.muted": { light: "#5f5b56", dark: "#8c8c8c", note: "Body copy" },
  "fg.subtle": { light: "#6f6b66", dark: "#808080", note: "Labels and metadata" },
  accent: { light: "#856739", dark: "#c8a97e", note: "Links, highlights, focus" },
  "accent.hover": { light: "#6f5530", dark: "#b89560", note: "Accent on hover" },
  "accent.contrast": { light: "#ffffff", dark: "#0a0a0a", note: "Text on an accent fill" },
  "border.input": { light: "#8a857f", dark: "#5e5e5e", note: "Form field edges (3:1 non-text contrast)" },
  "border.strong": { light: "#d8d4ce", dark: "#2a2a2a", note: "Pills and outlines" },
  "border.default": { light: "#e2dfd9", dark: "#1c1c1c", note: "Row and card rules" },
  "border.subtle": { light: "#e8e4de", dark: "#161616", note: "Section dividers" },
};

// Which pairs must pass, and at what ratio. Text needs 4.5:1, UI edges 3:1.
export const CONTRAST_CHECKS = [
  { fg: "fg.default", bg: "bg.canvas", min: 4.5 },
  { fg: "fg.body", bg: "bg.alt", min: 4.5 },
  { fg: "fg.muted", bg: "bg.canvas", min: 4.5 },
  { fg: "fg.muted", bg: "bg.alt", min: 4.5 },
  { fg: "fg.subtle", bg: "bg.canvas", min: 4.5 },
  { fg: "fg.subtle", bg: "bg.alt", min: 4.5 },
  { fg: "accent", bg: "bg.canvas", min: 4.5 },
  { fg: "accent", bg: "bg.alt", min: 4.5 },
  { fg: "accent.contrast", bg: "accent", min: 4.5 },
  { fg: "border.input", bg: "bg.alt", min: 3 },
];

export const MOTION = {
  ease: [0.22, 1, 0.36, 1],
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  duration: { fast: 0.25, base: 0.45, slow: 0.8 },
};

const semanticColors = Object.fromEntries(
  Object.entries(COLOR_TOKENS).map(([name, { light, dark }]) => [name, { default: light, _dark: dark }])
);

const theme = extendTheme({
  config: {
    // Follow the OS setting until the visitor picks a theme themselves
    initialColorMode: "system",
    useSystemColorMode: false,
    disableTransitionOnChange: true,
  },
  fonts: {
    heading: "'Playfair Display Variable', Georgia, serif",
    body: "'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrains Mono Variable', ui-monospace, Menlo, monospace",
  },
  semanticTokens: {
    colors: {
      ...semanticColors,
      "nav.bg": { default: "rgba(248,247,244,0.88)", _dark: "rgba(10,10,10,0.82)" },
      "grid.line": { default: "rgba(0,0,0,0.035)", _dark: "rgba(255,255,255,0.025)" },
    },
  },
  // Type scale. Nothing on the site goes below 11px.
  textStyles: {
    eyebrow: {
      fontFamily: "mono",
      fontSize: "12px",
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      color: "accent",
    },
    label: {
      fontFamily: "mono",
      fontSize: "11px",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "fg.subtle",
    },
    display: {
      fontFamily: "heading",
      fontSize: ["58px", null, "80px", "96px"],
      fontWeight: 400,
      lineHeight: 1,
      letterSpacing: "-0.025em",
    },
    h1: {
      fontFamily: "heading",
      fontSize: ["48px", null, "80px", "104px"],
      fontWeight: 400,
      lineHeight: 1,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontFamily: "heading",
      fontSize: ["34px", null, "50px"],
      fontWeight: 400,
      lineHeight: 1.18,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: "heading",
      fontSize: ["28px", null, "34px"],
      fontWeight: 400,
      lineHeight: 1.2,
    },
    lead: {
      fontFamily: "body",
      fontSize: ["17px", null, "20px"],
      fontWeight: 300,
      lineHeight: 1.7,
      color: "fg.muted",
    },
    body: {
      fontFamily: "body",
      fontSize: "16px",
      fontWeight: 300,
      lineHeight: 1.85,
      color: "fg.muted",
    },
    small: {
      fontFamily: "body",
      fontSize: "14px",
      fontWeight: 300,
      lineHeight: 1.6,
      color: "fg.subtle",
    },
  },
  styles: {
    global: {
      body: {
        bg: "bg.canvas",
        color: "fg.default",
        fontFamily: "body",
      },
      // Visible keyboard focus everywhere; mouse clicks don't show it
      ":focus-visible": {
        outline: "2px solid",
        outlineColor: "accent",
        outlineOffset: "4px",
      },
      // Headings break into even lines instead of leaving one word on the last
      "h1, h2, h3": {
        textWrap: "balance",
      },
      "::selection": {
        background: "rgba(200, 169, 126, 0.25)",
      },
    },
  },
});

export default theme;
