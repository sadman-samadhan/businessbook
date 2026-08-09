import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ServiceWorkerCleaner } from '@/components/ServiceWorkerCleaner';

export const metadata: Metadata = {
  title: 'B Diamond Beauty Salon | Booking, Accounting & Staff OS',
  description: 'All-in-one booking, invoicing, staff management, and accounting system for B Diamond Beauty Salon.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <AuthProvider>
          <ThemeProvider>
            <ServiceWorkerCleaner />
            {children}
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
