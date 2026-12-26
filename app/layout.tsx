import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PUNAH | Customer Retention Automation for Restaurants',
  description: 'Help your restaurant bring customers back with PUNAH. Discover customer retention automation, personalised offers, birthday campaigns and restaurant marketing solutions.',
  openGraph: {
    title: 'PUNAH | Bring Them Back. Again.',
    description: 'Thoughtful customer relationships for restaurants that people love to return to.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
