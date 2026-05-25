import React from 'react';
import { styled } from '@mui/material';

const StyledSkipLink = styled('a')(({ theme }) => ({
  position: 'absolute',
  top: -40,
  left: 0,
  background: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  padding: '8px 16px',
  zIndex: 9999,
  textDecoration: 'none',
  fontWeight: 600,
  borderRadius: '0 0 4px 0',
  '&:focus': {
    top: 0,
  },
}));

export default function SkipLink() {
  return (
    <StyledSkipLink href="#main-content">
      Skip to main content
    </StyledSkipLink>
  );
}
