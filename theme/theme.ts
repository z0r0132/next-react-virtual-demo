import { createTheme } from '@mui/material/styles';

type ThemeMode = 'light' | 'dark';

export function createAppTheme(mode: ThemeMode) {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'dark' ? '#8ab4f8' : '#1a73e8',
      },
      background: {
        default: mode === 'dark' ? '#121212' : '#f5f7fa',
        paper: mode === 'dark' ? '#1e1e1e' : '#ffffff',
      },
      text: {
        primary: mode === 'dark' ? '#e8eaed' : '#202124',
        secondary: mode === 'dark' ? '#9aa0a6' : '#5f6368',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
      body2: {
        color: mode === 'dark' ? '#9aa0a6' : '#5f6368',
      },
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            background: mode === 'dark' ? '#1e1e1e' : '#ffffff',
            color: mode === 'dark' ? '#e8eaed' : '#202124',
            borderBottom: `1px solid ${mode === 'dark' ? '#303134' : '#e0e0e0'}`,
            boxShadow: 'none',
          },
        },
      },
      MuiButtonBase: {
        styleOverrides: {
          root: {
            '&:focus-visible': {
              outline: '2px solid #1a73e8',
              outlineOffset: '2px',
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            '&:focus-visible': {
              outline: `2px solid ${mode === 'dark' ? '#8ab4f8' : '#1a73e8'}`,
              outlineOffset: '2px',
            },
          },
        },
      },
    },
  });
}

const defaultTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1a73e8',
    },
    background: {
      default: '#f5f7fa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
    body2: {
      color: '#5f6368',
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: '#ffffff',
          color: '#202124',
          borderBottom: '1px solid #e0e0e0',
          boxShadow: 'none',
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&:focus-visible': {
            outline: '2px solid #1a73e8',
            outlineOffset: '2px',
          },
        },
      },
    },
  },
});

export default defaultTheme;
