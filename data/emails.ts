export interface Email {
  id: string;
  from: string;
  fromName: string;
  to: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  starred: boolean;
  labels: string[];
}

const NAMES = [
  { name: 'Alice Johnson', email: 'alice@example.com' },
  { name: 'Bob Martinez', email: 'bob@example.com' },
  { name: 'Carol Chen', email: 'carol@example.com' },
  { name: 'David Kim', email: 'david@example.com' },
  { name: 'Elena Rossi', email: 'elena@example.com' },
  { name: 'Frank Wright', email: 'frank@example.com' },
  { name: 'Grace Liu', email: 'grace@example.com' },
  { name: 'Hassan Patel', email: 'hassan@example.com' },
  { name: 'Ingrid Johansson', email: 'ingrid@example.com' },
  { name: 'James O\'Brien', email: 'james@example.com' },
];

const LOREM_PARAGRAPHS = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
  'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi.',
];

const SUBJECT_PREFIXES = [
  'Re:', 'Fwd:', 'Update:', 'Meeting:', 'Weekly Report',
  'Project:', 'Action Required:', 'FYI:', 'Reminder:', 'Review:',
];

const SUBJECT_TOPICS = [
  'Project Update', 'Q4 Planning', 'Team Sync', 'Design Review',
  'Budget Approval', 'Sprint Retrospective', 'Launch Timeline',
  'Customer Feedback', 'Infrastructure Migration', 'Security Audit',
  'Marketing Campaign', 'Engineering All Hands', 'Product Roadmap',
  'Hiring Pipeline', 'OKR Check-in',
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateEmails(count: number): Email[] {
  const emails: Email[] = [];
  const rand = seededRandom(42);
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const sender = NAMES[Math.floor(rand() * NAMES.length)];
    const prefix = SUBJECT_PREFIXES[Math.floor(rand() * SUBJECT_PREFIXES.length)];
    const topic = SUBJECT_TOPICS[Math.floor(rand() * SUBJECT_TOPICS.length)];
    const num = Math.floor(rand() * 100);
    const subject = `${prefix} ${topic} #${num}`;

    const numParagraphs = 2 + Math.floor(rand() * 3);
    const body = Array.from({ length: numParagraphs }, (_, j) =>
      LOREM_PARAGRAPHS[j % LOREM_PARAGRAPHS.length]
    ).join('\n\n');

    const preview = body.substring(0, 80) + (body.length > 80 ? '…' : '');

    const daysAgo = Math.floor(rand() * 30);
    const hoursAgo = Math.floor(rand() * 24);
    const date = new Date(now.getTime() - (daysAgo * 86400000) - (hoursAgo * 3600000));

    const read = rand() < 0.3;
    const starred = rand() < 0.1;

    const possibleLabels = ['inbox', 'work', 'important', 'personal'];
    const labels = possibleLabels.filter(() => rand() < 0.3);
    if (labels.length === 0) labels.push('inbox');

    emails.push({
      id: `email-${i + 1}`,
      from: sender.email,
      fromName: sender.name,
      to: 'me@example.com',
      subject,
      preview,
      body,
      date: date.toISOString(),
      read,
      starred,
      labels,
    });
  }

  return emails;
}

export function getEmailById(emails: Email[], id: string): Email | undefined {
  return emails.find((e) => e.id === id);
}
