import React from 'react';
import {
  Paper,
  Typography,
  Chip,
  Stack,
  Divider,
  Alert,
} from '@mui/material';
import type { Email } from '../data/emails';

interface EmailDetailProps {
  email: Email | null;
}

function formatFullDate(iso: string): string {
  return new Date(iso).toLocaleString([], {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function EmailDetail({ email }: EmailDetailProps) {
  if (!email) {
    return (
      <Paper sx={{ p: 3, mt: 2 }}>
        <Alert severity="warning" role="alert">
          Email not found.
        </Alert>
      </Paper>
    );
  }

  return (
    <Paper
      component="article"
      aria-label={`Email: ${email.subject}`}
      data-testid="email-detail"
      sx={{ p: { xs: 2, sm: 3 }, mt: 0, borderRadius: 0 }}
    >
      <header>
        <Typography
          variant="h6"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 2,
            fontSize: { xs: '1.05rem', sm: '1.25rem' },
          }}
        >
          {email.subject}
        </Typography>
      </header>

      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        sx={{ mb: 2 }}
        useFlexGap
        aria-label="Email labels"
      >
        {email.labels.map((label) => (
          <Chip
            key={label}
            label={label}
            size="small"
            variant="outlined"
            sx={{ textTransform: 'capitalize' }}
          />
        ))}
      </Stack>

      <Stack
        component="dl"
        spacing={1}
        aria-label="Email metadata"
      >
        <Stack direction="row" spacing={1}>
          <Typography
            variant="body2"
            color="text.secondary"
            component="dt"
            sx={{ fontWeight: 600, minWidth: 50 }}
          >
            From:
          </Typography>
          <Typography variant="body2" color="text.secondary" component="dd">
            {email.fromName} &lt;{email.from}&gt;
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Typography
            variant="body2"
            color="text.secondary"
            component="dt"
            sx={{ fontWeight: 600, minWidth: 50 }}
          >
            To:
          </Typography>
          <Typography variant="body2" color="text.secondary" component="dd">
            {email.to}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Typography
            variant="body2"
            color="text.secondary"
            component="dt"
            sx={{ fontWeight: 600, minWidth: 50 }}
          >
            Date:
          </Typography>
          <Typography variant="body2" color="text.secondary" component="dd">
            {formatFullDate(email.date)}
          </Typography>
        </Stack>
      </Stack>

      <Divider sx={{ my: 2 }} />

      <section aria-label="Email body">
        <Typography
          variant="body1"
          component="div"
          sx={{
            whiteSpace: 'pre-wrap',
            lineHeight: 1.7,
            color: 'text.primary',
            fontSize: { xs: '0.9rem', sm: '1rem' },
          }}
        >
          {email.body}
        </Typography>
      </section>
    </Paper>
  );
}
