import { CSSReset, ColorModeProvider, EnvironmentProvider, GlobalStyle, ThemeProvider } from "@chakra-ui/react";
import theme from "./Theme";

// The same pieces Chakra's own <ChakraProvider> puts together, minus its toast system.
// This site never shows a toast, and leaving it out keeps the toast code, and the full
// Framer Motion build it pulls in, out of the first download.
const Provider = ({ children }) => (
  <ThemeProvider theme={theme}>
    <ColorModeProvider options={theme.config}>
      <CSSReset />
      <GlobalStyle />
      <EnvironmentProvider>{children}</EnvironmentProvider>
    </ColorModeProvider>
  </ThemeProvider>
);

export default Provider;
