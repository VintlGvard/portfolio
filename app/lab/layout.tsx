import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './lab.css';

export const metadata: Metadata = {
  title: 'Vitaliy Smirnov · Fullstack product engineer · Lab',
  robots: { index: false, follow: false },
  alternates: null,
  openGraph: null,
  twitter: null,
};

export default function LabLayout({ children }: { children: ReactNode }) {
  return <div className="vg">{children}</div>;
}
