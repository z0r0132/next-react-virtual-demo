import type { AppProps } from 'next/app';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { ThemeContextProvider } from '../context/ThemeContext';
import { useThemeMode } from '../hooks/useThemeMode';
import { createAppTheme } from '../theme/theme';
import SkipLink from '../components/SkipLink';
import { useMemo } from 'react';

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { mode } = useThemeMode();
  const theme = useMemo(() => createAppTheme(mode), [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeContextProvider>
      <ThemeWrapper>
        <SkipLink />
        <Component {...pageProps} />
      </ThemeWrapper>
    </ThemeContextProvider>
  );
}
