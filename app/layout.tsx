import './globals.css';
import ThemeProvider from '../providers/ThemeProvider';
import { auth } from '@/lib/auth';

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="ru" suppressHydrationWarning={true}>
      <body>
          <ThemeProvider>
            <main>{children}</main>
          </ThemeProvider>
      </body>
    </html>
  );
}