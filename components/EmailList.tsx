'use client';

import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Typography, Box, Stack } from '@mui/material';
import type { Email } from '../data/emails';
import EmailRow from './EmailRow';

interface EmailListProps {
  emails: Email[];
}

const ROW_HEIGHT = 88;

export default function EmailList({ emails }: EmailListProps) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: emails.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 5,
  });

  if (emails.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Stack spacing={1} alignItems="center">
          <Typography variant="body1" color="text.secondary">
            No emails found.
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      component="section"
      role="list"
      aria-label="Email list"
      aria-describedby="email-list-description"
      ref={parentRef}
      data-testid="email-list"
      sx={{
        height: 'calc(100vh - 64px)',
        overflow: 'auto',
        bgcolor: 'background.paper',
      }}
    >
      <Typography
        id="email-list-description"
        variant="caption"
        sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}
      >
        Showing {emails.length} emails. Use arrow keys to navigate.
      </Typography>
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: 'relative',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={virtualItem.key}
            data-index={virtualItem.index}
            ref={virtualizer.measureElement}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            <EmailRow email={emails[virtualItem.index]} />
          </div>
        ))}
      </div>
    </Box>
  );
}
