import { GetServerSideProps } from 'next';
import Layout from '../components/Layout';
import EmailList from '../components/EmailList';
import SEOHead from '../components/SEOHead';
import type { Email } from '../data/emails';
import { generateEmails } from '../data/emails';
import { Typography, Box, Stack } from '@mui/material';

interface HomeProps {
  emails: Email[];
}

export default function Home({ emails }: HomeProps) {
  return (
    <>
      <SEOHead
        title="Email Dashboard"
        description="Professional email management interface with virtualized lists"
        keywords={['email', 'dashboard', 'inbox', 'management', 'virtualized']}
      />
      <Layout title="Inbox" emailCount={emails.length}>
        <Box component="section" aria-labelledby="dashboard-title">
          <Box
            sx={{
              px: { xs: 2, sm: 3 },
              py: 2,
              bgcolor: 'background.paper',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography
              id="dashboard-title"
              variant="h5"
              component="h1"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                fontSize: { xs: '1.25rem', sm: '1.5rem' },
              }}
            >
              Email Dashboard
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              component="p"
              sx={{ mt: 0.5 }}
            >
              Manage your inbox efficiently
            </Typography>
          </Box>

          <Box component="section" aria-labelledby="email-list-title">
            <Typography
              id="email-list-title"
              variant="h6"
              component="h2"
              sx={{
                px: { xs: 2, sm: 3 },
                py: 1.5,
                fontWeight: 600,
                fontSize: { xs: '0.95rem', sm: '1rem' },
                bgcolor: 'background.default',
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              Your Emails
            </Typography>
            <EmailList emails={emails} />
          </Box>
        </Box>
      </Layout>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  try {
    const emails = generateEmails(100);
    return { props: { emails } };
  } catch (err) {
    console.error('Failed to generate emails:', err);
    return { props: { emails: [] } };
  }
};
