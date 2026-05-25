import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Chip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import InboxIcon from '@mui/icons-material/Inbox';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useRouter } from 'next/router';
import { useThemeMode } from '../hooks/useThemeMode';

interface HeaderProps {
  emailCount?: number;
}

export default function Header({ emailCount }: HeaderProps) {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { mode, toggleMode } = useThemeMode();

  return (
    <AppBar
      position="sticky"
      component="header"
      role="banner"
      aria-label="Main navigation"
    >
      <Toolbar disableGutters sx={{ px: { xs: 1, sm: 2 } }}>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="Open menu"
          sx={{ mr: 1, display: { sm: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Box
          component="span"
          sx={{ display: 'flex', alignItems: 'center', mr: 2 }}
          aria-label="Email App Logo"
        >
          <InboxIcon sx={{ mr: 0.5, color: 'primary.main' }} />
          <Typography
            variant="h6"
            component="span"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              fontSize: { xs: '1rem', sm: '1.25rem' },
            }}
          >
            Email App
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {emailCount !== undefined && (
          <Chip
            label={`${emailCount} emails`}
            size="small"
            color="primary"
            variant="outlined"
            aria-label={`${emailCount} emails in inbox`}
            sx={{ mr: 1 }}
          />
        )}

        <IconButton
          onClick={toggleMode}
          color="inherit"
          aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          sx={{ minHeight: 44, minWidth: 44 }}
        >
          {mode === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
        </IconButton>

        {!isMobile && (
          <Typography
            variant="body2"
            color="text.secondary"
            component="span"
            aria-current={router.pathname === '/' ? 'page' : undefined}
          >
            Dashboard
          </Typography>
        )}
      </Toolbar>
    </AppBar>
  );
}
