'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  FileText,
  Download,
  FileSpreadsheet,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  Layers,
  Award,
  BookOpen,
  X,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import '../universe/universe.css';
import BackgroundVideo from '../../components/universe/BackgroundVideo';
import Navbar from '../../components/universe/Navbar';
import Footer from '../../components/universe/Footer';
import {
  TRACK_PROBLEMS,
  SUBMISSION_TEMPLATE,
  type ProblemStatement,
  type TrackProblems,
} from '../../lib/problems';
import { REGISTER_URL } from '../../lib/content';

function ProblemsContent() {
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get('track') || 'all';
  const [activeTrack, setActiveTrack] = useState<string>(initialTrack);
  const [showSlides, setShowSlides] = useState<boolean>(false);
  const [selectedPs, setSelectedPs] = useState<{
    ps: ProblemStatement;
    track: TrackProblems;
  } | null>(null);

  useEffect(() => {
    document.documentElement.classList.remove('lock');
  }, []);

  useEffect(() => {
    const param = searchParams.get('track');
    if (param) {
      setActiveTrack(param);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!selectedPs) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPs(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPs]);

  const visibleTracks =
    activeTrack === 'all'
      ? TRACK_PROBLEMS
      : TRACK_PROBLEMS.filter((t) => t.slug === activeTrack);

  return (
    <div className="universe-page problems-page">
      <BackgroundVideo />
      <Navbar />

      <main className="universe-content">
        <section className="problems-hero">
          <div className="universe-container">
            <div className="problems-back-row">
              <Link href="/universe" className="problems-back-link">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Incursion Universe</span>
              </Link>
            </div>

            <div className="universe-eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Official Challenge Dossier · 5 Tracks · 20 Problem Statements</span>
            </div>

            <h1 className="problems-hero-title">
              Problem Statements <span className="problems-hero-accent">&amp; Submission Deck</span>
            </h1>

            <p className="problems-hero-subtitle">
              Select your battleground sector, inspect all 4 official problem statements per track (sponsored tracks
              highlighted in gold), and download the mandatory INCURSION 2027 Idea Submission PPT template.
            </p>

            {/* Official PPT Submission Template Card */}
            <div className="problems-template-card">
              <span className="doom-corner tc-tl" />
              <span className="doom-corner tc-tr" />
              <span className="doom-corner tc-bl" />
              <span className="doom-corner tc-br" />

              <div className="problems-template-main">
                <div className="problems-template-info">
                  <div className="problems-template-badge">
                    <span className="doom-dot" />
                    <span>MANDATORY FOR ROUND 1 &amp; ROUND 2 SUBMISSION</span>
                  </div>
                  <div className="problems-template-heading-row">
                    <div className="problems-template-icon">
                      <FileSpreadsheet className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="problems-template-title">{SUBMISSION_TEMPLATE.title}</h2>
                      <p className="problems-template-desc">{SUBMISSION_TEMPLATE.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="problems-template-actions">
                  <a
                    href={SUBMISSION_TEMPLATE.url}
                    download={SUBMISSION_TEMPLATE.fileName}
                    className="problems-ppt-btn"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PPT Template (.pptx)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowSlides((v) => !v)}
                    className="problems-outline-btn"
                  >
                    <span>8-Slide Outline</span>
                    {showSlides ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  <a
                    href={REGISTER_URL || '/universe#schedule'}
                    target={REGISTER_URL ? '_blank' : undefined}
                    rel={REGISTER_URL ? 'noopener noreferrer' : undefined}
                    className="problems-register-btn"
                  >
                    <span>Submit on Unstop</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {showSlides && (
                <div className="problems-slides-preview">
                  <div className="problems-slides-label">MANDATORY 8-SLIDE DECK STRUCTURE:</div>
                  <div className="problems-slides-grid">
                    {SUBMISSION_TEMPLATE.slides.map((slide) => (
                      <div key={slide} className="problems-slide-chip">
                        {slide}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Track Filter Pills */}
            <div className="problems-filter-bar" role="tablist" aria-label="Filter problem statements by track">
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === 'all'}
                onClick={() => setActiveTrack('all')}
                className={`problems-filter-pill ${activeTrack === 'all' ? 'active' : ''}`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>All Tracks (20 PS)</span>
              </button>

              {TRACK_PROBLEMS.map((track) => (
                <button
                  key={track.slug}
                  type="button"
                  role="tab"
                  aria-selected={activeTrack === track.slug}
                  onClick={() => setActiveTrack(track.slug)}
                  className={`problems-filter-pill ${activeTrack === track.slug ? 'active' : ''}`}
                >
                  <span className="problems-filter-num">{track.number}</span>
                  <span>{track.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Track Sectors & 4 PS Grid */}
        <section className="problems-sectors-section">
          <div className="universe-container">
            <div className="problems-sectors-stack">
              {visibleTracks.map((track) => (
                <div key={track.sectorId} id={track.slug} className="problems-sector-block">
                  <div className="problems-sector-head">
                    <div>
                      <div className="doom-sector-badge" style={{ marginBottom: '10px' }}>
                        <span className="doom-dot" />
                        <span>{track.sectorId} · 4 PROBLEM STATEMENTS</span>
                      </div>
                      <h2 className="problems-sector-title">{track.name}</h2>
                      <div className="doom-card-tag">{track.tag}</div>
                      <p className="problems-sector-note">{track.themeNote}</p>
                    </div>

                    <a
                      href={track.trackPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="problems-sector-pdf-btn"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download {track.name} PDF</span>
                    </a>
                  </div>

                  {track.importantNotice && (
                    <div className="problems-track-notice" role="note">
                      <div className="problems-track-notice-badge">
                        <Info className="w-3.5 h-3.5 shrink-0" />
                        <span>RINGS PS · R3 TOOLS NOTICE</span>
                      </div>
                      <p className="problems-track-notice-text">{track.importantNotice}</p>
                    </div>
                  )}

                  <div className="problems-grid">
                    {track.problems.map((ps) => (
                      <article
                        key={ps.id}
                        className={`doom-card problems-ps-card ${
                          ps.sponsored ? 'doom-card-gold problems-ps-card-sponsored' : ''
                        }`}
                      >
                        <span className="doom-corner tc-tl" />
                        <span className="doom-corner tc-tr" />
                        <span className="doom-corner tc-bl" />
                        <span className="doom-corner tc-br" />

                        <div className="problems-ps-top">
                          <div className="problems-ps-badges">
                            <span className={`problems-ps-code ${ps.sponsored ? 'sponsored' : ''}`}>
                              {ps.code}
                            </span>
                            <span className="problems-ps-category">{ps.category}</span>
                          </div>
                          {ps.sponsored ? (
                            <span
                              className="problems-ps-sponsor-badge"
                              title={`Sponsored by ${ps.sponsorName}`}
                            >
                              <Award className="w-3 h-3 shrink-0" />
                              <span>SPONSORED</span>
                            </span>
                          ) : (
                            <span className="problems-ps-format">PAGE {ps.pageNumber}</span>
                          )}
                        </div>

                        <div className="problems-ps-body">
                          <div>
                            {ps.sponsored && ps.sponsorName && (
                              <div className="problems-ps-sponsor-line">
                                Powered by {ps.sponsorName}
                              </div>
                            )}
                            <div className="problems-ps-icon-title">
                              <div className="doom-card-icon">
                                <FileText
                                  className={`w-5 h-5 ${ps.sponsored ? 'text-amber-300' : 'text-emerald-400'}`}
                                />
                              </div>
                              <h3 className="problems-ps-title">{ps.title}</h3>
                            </div>
                          </div>

                          <div className="problems-ps-meta-list">
                            <div className="problems-ps-meta-row">
                              <span className="problems-ps-meta-label">HUNT FOR</span>
                              <p className="problems-ps-meta-val">{ps.huntFor}</p>
                            </div>
                            <div className="problems-ps-meta-row">
                              <span className="problems-ps-meta-label">BUILD ON</span>
                              <p className="problems-ps-meta-val">{ps.buildOn}</p>
                            </div>
                            {ps.dataToolsNotice && (
                              <div className="problems-ps-notice-pill">
                                <Info className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  <strong>R3 Only (Data &amp; Tools):</strong> Follow PS directly for R1 &amp; R2 (no Rings consultation needed)
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="problems-ps-actions">
                          <button
                            type="button"
                            onClick={() => setSelectedPs({ ps, track })}
                            className={`problems-ps-btn ${ps.sponsored ? 'sponsored' : ''}`}
                          >
                            <BookOpen className="w-3.5 h-3.5 shrink-0" />
                            <span>Full Dossier</span>
                          </button>

                          <a
                            href={ps.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="problems-ps-pdf-link"
                          >
                            <FileText className="w-3.5 h-3.5 shrink-0" />
                            <span>PDF p.{ps.pageNumber}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>

      {/* Full PS Dossier Modal */}
      {selectedPs && (
        <div
          className="problems-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ps-modal-title"
          onClick={() => setSelectedPs(null)}
        >
          <div className="problems-modal" onClick={(e) => e.stopPropagation()}>
            <div className="problems-modal-header">
              <div>
                <div className="problems-ps-badges" style={{ marginBottom: '8px' }}>
                  <span
                    className={`problems-ps-code ${selectedPs.ps.sponsored ? 'sponsored' : ''}`}
                  >
                    {selectedPs.ps.code}
                  </span>
                  <span className="problems-ps-category">{selectedPs.track.name}</span>
                  <span className="problems-ps-category">{selectedPs.ps.category}</span>
                  {selectedPs.ps.sponsored && (
                    <span className="problems-ps-sponsor-badge">
                      <Award className="w-3 h-3" />
                      <span>SPONSORED · {selectedPs.ps.sponsorName}</span>
                    </span>
                  )}
                </div>
                <h2 id="ps-modal-title" className="problems-modal-title">
                  {selectedPs.ps.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPs(null)}
                className="problems-modal-close"
                aria-label="Close dossier"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="problems-modal-body">
              <div className="problems-modal-block">
                <div className="problems-modal-block-title">01 BACKGROUND</div>
                <p>{selectedPs.ps.background}</p>
              </div>

              <div className="problems-modal-block">
                <div className="problems-modal-block-title">02 OBJECTIVE</div>
                <p>{selectedPs.ps.objective}</p>
              </div>

              <div className="problems-modal-block">
                <div className="problems-modal-block-title">03 SUGGESTED FOCUS AREAS</div>
                <ul>
                  {selectedPs.ps.suggestedFocusAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="problems-modal-block">
                <div className="problems-modal-block-title">04 DATA &amp; TOOLS</div>
                {selectedPs.ps.dataToolsNotice && (
                  <div className="problems-modal-tools-notice">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{selectedPs.ps.dataToolsNotice}</span>
                  </div>
                )}
                <ul>
                  {selectedPs.ps.dataAndTools.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="problems-modal-block highlight-pink">
                <div className="problems-modal-block-title">05 MUST-SHOW DEMO</div>
                <p>{selectedPs.ps.mustShowDemo}</p>
              </div>

              <div className="problems-modal-block highlight-gold">
                <div className="problems-modal-block-title">06 BONUS</div>
                <ul>
                  {selectedPs.ps.bonus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="problems-modal-block">
                <div className="problems-modal-block-title">07 PROBLEM VALIDATION / SOURCES</div>
                <ul>
                  {selectedPs.ps.sources.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="problems-modal-footer">
              <a
                href={selectedPs.ps.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="problems-ppt-btn"
              >
                <Download className="w-4 h-4" />
                <span>Open Full PDF (Page {selectedPs.ps.pageNumber})</span>
              </a>

              <a
                href={SUBMISSION_TEMPLATE.url}
                download={SUBMISSION_TEMPLATE.fileName}
                className="problems-register-btn"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Download PPT Template</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProblemsPage() {
  return (
    <Suspense fallback={<div className="universe-page" />}>
      <ProblemsContent />
    </Suspense>
  );
}
