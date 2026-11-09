import type { Metadata } from 'next';
import NotFoundView from '@/components/NotFoundView';

export const metadata: Metadata = {
  metadataBase: new URL('https://vintlgvard.com'),
  title: '404 — Page Not Found | VintlGvard',
};

export default function NotFound() {
  return <NotFoundView />;
}
