import { GetServerSideProps } from 'next';
import Layout from '../../components/Layout';
import EmailDetail from '../../components/EmailDetail';
import SEOHead from '../../components/SEOHead';
import { generateEmails, getEmailById } from '../../data/emails';
import type { Email } from '../../data/emails';

interface EmailPageProps {
  email: Email | null;
}

export default function EmailPage({ email }: EmailPageProps) {
  return (
    <>
      <SEOHead
        title={email ? `Email: ${email.subject}` : 'Email'}
        description={email ? `Email from ${email.fromName}: ${email.subject}` : 'Email detail view'}
        keywords={['email', 'detail', 'message']}
        ogType="article"
      />
      <Layout
        title={email ? email.subject : 'Email'}
        showBack
      >
        <EmailDetail email={email} />
      </Layout>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<EmailPageProps> = async (
  context
) => {
  const id = context.params?.id as string;

  try {
    const emails = generateEmails(100);
    const email = getEmailById(emails, id);
    return { props: { email: email ?? null } };
  } catch (err) {
    console.error('Failed to load email:', err);
    return { props: { email: null } };
  }
};
