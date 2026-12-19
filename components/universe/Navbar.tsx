'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { REGISTER_URL } from '../../lib/content';
import AudioPlayer from './AudioPlayer';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isProblemsPage = pathname === '/problems';
  const sectionPrefix = pathname === '/universe' ? '' : '/universe';

  return (
    <header className="universe-navbar">
      {/* Brand */}
      <Link href="/universe" className="universe-nav-brand">
        <img
          src="/gdg-logo.svg"
          alt="GDG on Campus Dr. D. Y. Patil Institute of Technology Pune Logo"
          className="universe-nav-logo"
        />
        <span className="universe-nav-collab" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M2.5 2.5l11 11M13.5 2.5l-11 11" />
          </svg>
        </span>
        <img
          src="/incursion-logo.webp"
          alt="INCURSION 2027 24-Hour National Level Hackathon"
          className="universe-nav-incursion-logo"
        />
      </Link>

      {/* Desktop Nav Links */}
      <nav className="universe-nav-links">
        <a href={`${sectionPrefix}#about`}>About</a>
        <a href={`${sectionPrefix}#tracks`}>Tracks</a>
        <Link
          href="/problems"
          className={`universe-nav-problems ${isProblemsPage ? 'is-active' : ''}`}
        >
          <span className="universe-nav-problems-dot" aria-hidden="true" />
          <span>Problems</span>
        </Link>
        <a href={`${sectionPrefix}#schedule`}>Schedule</a>
        <a href={`${sectionPrefix}#prizes`}>Prizes</a>
        <a href={`${sectionPrefix}#sponsors`}>Sponsors</a>
        <Link href="/" className="universe-nav-replay">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" width="12" height="12">
            <path d="M6 3L1 8l5 5M1 8h14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Replay Film
        </Link>
      </nav>

      {/* Action Buttons (Sound + Register) */}
      <div className="universe-nav-actions">
        <AudioPlayer />
        <a
          href={REGISTER_URL || '#schedule'}
          target={REGISTER_URL ? '_blank' : undefined}
          rel={REGISTER_URL ? 'noopener noreferrer' : undefined}
          className="universe-nav-btn"
          title={REGISTER_URL ? 'Register Now on Unstop' : 'Registrations opening soon'}
        >
          <span>Register Now</span>
          <svg viewBox="0 0 18 8" fill="none" stroke="currentColor" width="14" height="8">
            <path d="M0 4h17M13 1l4 3-4 3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Mobile Hamburger Button */}
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="universe-mobile-toggle"
        aria-label="Toggle Navigation Menu"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {mobileOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Drawer */}
      <div className={`universe-mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <Link
          href="/problems"
          onClick={() => setMobileOpen(false)}
          className={`universe-mobile-problems ${isProblemsPage ? 'is-active' : ''}`}
        >
          <span className="universe-nav-problems-dot" aria-hidden="true" />
          <span>Problem Statements &amp; PPT</span>
        </Link>
        <a href={`${sectionPrefix}#about`} onClick={() => setMobileOpen(false)}>About</a>
        <a href={`${sectionPrefix}#tracks`} onClick={() => setMobileOpen(false)}>Tracks</a>
        <a href={`${sectionPrefix}#schedule`} onClick={() => setMobileOpen(false)}>Schedule</a>
        <a href={`${sectionPrefix}#prizes`} onClick={() => setMobileOpen(false)}>Prizes</a>
        <a href={`${sectionPrefix}#sponsors`} onClick={() => setMobileOpen(false)}>Sponsors</a>
        <Link href="/" onClick={() => setMobileOpen(false)} style={{ color: 'var(--em)' }}>
          ← Replay Film Experience
        </Link>
        <a
          href={REGISTER_URL || '#schedule'}
          target={REGISTER_URL ? '_blank' : undefined}
          rel={REGISTER_URL ? 'noopener noreferrer' : undefined}
          onClick={() => setMobileOpen(false)}
          className="universe-nav-btn"
          style={{ textAlign: 'center', justifyContent: 'center', marginTop: '10px' }}
        >
          Register Now
        </a>
      </div>
    </header>
  );
}
