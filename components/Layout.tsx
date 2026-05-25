import React from 'react';
import { Box, Container, Typography, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/router';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  emailCount?: number;
}

export default function Layout({
  children,
  title = 'Inbox',
  showBack = false,
  emailCount,
}: LayoutProps) {
  const router = useRouter();

  return (
    <Box component="div" sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header emailCount={emailCount} />

      {showBack && (
        <Box component="nav" aria-label="Breadcrumb" sx={{ px: { xs: 2, sm: 3 }, py: 1 }}>
          <IconButton
            aria-label="Back to inbox"
            onClick={() => router.push('/')}
            size="small"
            color="primary"
            sx={{ minHeight: 44, minWidth: 44 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography
            variant="body2"
            component="span"
            color="text.secondary"
            sx={{ ml: 0.5 }}
          >
            Back to {title}
          </Typography>
        </Box>
      )}

      <Container
        component="main"
        id="main-content"
        maxWidth="md"
        disableGutters
        sx={{
          px: { xs: 0, sm: 2 },
          py: 0,
          maxWidth: { xs: '100%', md: 720 },
        }}
        aria-label="Main content"
      >
        {children}
      </Container>

      <Box
        component="footer"
        role="contentinfo"
        aria-label="Footer"
        sx={{
          py: 2,
          textAlign: 'center',
          borderTop: '1px solid',
          borderColor: 'divider',
          mt: 2,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          © {new Date().getFullYear()} Email App. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
