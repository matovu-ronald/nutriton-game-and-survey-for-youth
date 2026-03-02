import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'NutriQuest — Nutrition Game & Survey for Youth',
  description: 'An interactive nutrition education game and national dialogue survey for young people aged 10–18. Learn about healthy eating and share your views!',
  keywords: ['nutrition', 'youth', 'game', 'health', 'survey', 'education', 'healthy eating', 'national dialogue'],
  authors: [{ name: 'NutriQuest Team' }],
  openGraph: {
    title: 'NutriQuest — Nutrition Game & Survey for Youth',
    description: 'Play, learn, and share your views on nutrition!',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main style={{ minHeight: 'calc(100vh - 64px)' }}>
          {children}
        </main>
        <footer style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '32px 24px',
          textAlign: 'center',
          background: 'rgba(13,17,23,0.8)',
        }}>
          <div className="container">
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600 }}>
              🌿 NutriQuest — Empowering Youth with Nutrition Knowledge & Voice · {new Date().getFullYear()}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: 8 }}>
              Survey data collected anonymously for national nutrition policy dialogues.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
