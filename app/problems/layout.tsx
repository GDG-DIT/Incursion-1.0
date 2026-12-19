import type { ReactNode } from 'react';
import { SITE_URL } from '../../lib/structured-data';

export const metadata = {
  title: 'Problem Statements & Submission PPT Template',
  description:
    'Explore all 20 official INCURSION 2027 Problem Statements across 5 hackathon tracks (4 PS per track) and download the official Round 1 submission PPT template.',
  alternates: {
    canonical: '/problems',
  },
  openGraph: {
    title: 'INCURSION 2027 | Problem Statements & Submission Template',
    description:
      'Browse 4 problem statements per track across AI & Agentic AI, Cybersecurity & FinTech, Open Innovation, GovTech, and Smart Cities, plus the official submission PPT template.',
    url: `${SITE_URL}/problems`,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'INCURSION 2027 Problem Statements',
      },
    ],
  },
};

export default function ProblemsLayout({ children }: { children: ReactNode }) {
  return children;
}
