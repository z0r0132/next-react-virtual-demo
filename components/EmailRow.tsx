import React, { memo } from 'react';
import {
  Box,
  Typography,
  Stack,
  Avatar,
  Chip,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { useRouter } from 'next/router';
import type { Email } from '../data/emails';

interface EmailRowProps {
  email: Email;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffDays === 0) {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  if (diffDays < 7) {
    return d.toLocaleDateString([], { weekday: 'short' });
  }
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

const EmailRow = memo(function EmailRow({ email }: EmailRowProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/email/${email.id}`);
  };

  return (
    <Box
      role="listitem"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter') handleClick();
      }}
      tabIndex={0}
      aria-label={`Email from ${email.fromName}: ${email.subject}`}
      data-testid={`email-row-${email.id}`}
      sx={{
        display: 'flex',
        alignItems: 'center',
        px: { xs: 2, sm: 3 },
        py: 1.5,
        cursor: 'pointer',
        borderBottom: '1px solid',
        borderColor: 'divider',
        bgcolor: email.read ? 'inherit' : 'action.hover',
        transition: 'background-color 0.15s',
        '&:hover': {
          bgcolor: 'action.selected',
        },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: '-2px',
        },
        minHeight: 64,
      }}
    >
      <Avatar
        aria-hidden="true"
        sx={{
          mr: 2,
          width: 36,
          height: 36,
          fontSize: '0.875rem',
          bgcolor: 'primary.main',
          flexShrink: 0,
        }}
      >
        {email.fromName.charAt(0)}
      </Avatar>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={1}
        >
          <Typography
            variant="body2"
            component="span"
            noWrap
            sx={{
              fontWeight: email.read ? 400 : 700,
              color: 'text.primary',
              fontSize: { xs: '0.85rem', sm: '0.95rem' },
            }}
          >
            {email.fromName}
          </Typography>
          <Typography
            variant="caption"
            component="span"
            sx={{
              color: 'text.secondary',
              flexShrink: 0,
              fontSize: '0.75rem',
            }}
          >
            {formatDate(email.date)}
          </Typography>
        </Stack>

        <Typography
          variant="body2"
          noWrap
          sx={{
            fontWeight: email.read ? 400 : 600,
            color: 'text.primary',
            fontSize: { xs: '0.8rem', sm: '0.875rem' },
            mt: 0.25,
          }}
        >
          {email.subject}
        </Typography>

        <Typography
          variant="caption"
          noWrap
          component="p"
          sx={{
            color: 'text.secondary',
            mt: 0.25,
            lineHeight: 1.3,
          }}
        >
          {email.preview}
        </Typography>

        <Stack direction="row" spacing={0.5} mt={0.5} alignItems="center">
          {email.starred && (
            <StarIcon
              sx={{ color: '#fbbc04', fontSize: 16 }}
              aria-label="Starred"
            />
          )}
          {email.labels.includes('important') && (
            <Chip
              label="Important"
              size="small"
              variant="outlined"
              color="error"
              sx={{ height: 18, fontSize: '0.65rem' }}
            />
          )}
        </Stack>
      </Box>
    </Box>
  );
});

export default EmailRow;
