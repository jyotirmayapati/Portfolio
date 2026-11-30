import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  fonts: {
    heading: "'Playfair Display', Georgia, serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', monospace",
  },
  // Text colours are picked to pass WCAG AA (4.5:1) on both page backgrounds.
  // The gold is darkened in light mode, where #c8a97e is only 2.1:1.
  semanticTokens: {
    colors: {
      accent: { default: "#856739", _dark: "#c8a97e" },
      "accent.hover": { default: "#6f5530", _dark: "#b89560" },
      "fg.muted": { default: "#5f5b56", _dark: "#8c8c8c" },
      "fg.subtle": { default: "#6f6b66", _dark: "#808080" },
    },
  },
  styles: {
    global: (props) => ({
      body: {
        bg: props.colorMode === "dark" ? "#0a0a0a" : "#f8f7f4",
        color: props.colorMode === "dark" ? "#e8e8e8" : "#0c0c0c",
        transition: "background 0.3s ease, color 0.3s ease",
      },
      // Visible keyboard focus everywhere; mouse clicks don't show it
      ":focus-visible": {
        outline: "1px solid",
        outlineColor: props.colorMode === "dark" ? "#c8a97e" : "#856739",
        outlineOffset: "4px",
      },
    }),
  },
});

export default theme;
