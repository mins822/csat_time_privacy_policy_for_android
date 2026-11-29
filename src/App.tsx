/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { syncFaviconWithTheme } from './data/faviconAssets';
import {
  PRIVACY_POLICY_DOCUMENTS,
  PrivacyPolicyDocument,
  PrivacyPolicyLocale,
} from './data/privacyPolicyContent';

interface PrivacyTocItem {
  id: string;
  label: string;
  number?: string;
  level: 1 | 2 | 3;
}

function getInitialLocale(): PrivacyPolicyLocale {
  if (typeof window === 'undefined') return 'Ko-KR';
  try {
    const langParam = new URLSearchParams(window.location.search).get('lang');
    if (langParam && (langParam.toLowerCase() === 'en-us' || langParam.toLowerCase() === 'en')) {
      return 'en-US';
    }
  } catch {
    // Ignore invalid URL query parsing
  }
  return 'Ko-KR';
}

export default function App() {
  const [privacyLocale, setPrivacyLocale] = useState<PrivacyPolicyLocale>(getInitialLocale);
  const [isPrivacyTocOpen, setIsPrivacyTocOpen] = useState<boolean>(false);
  const [privacyTocItems, setPrivacyTocItems] = useState<PrivacyTocItem[]>([]);
  const [activePrivacyTocId, setActivePrivacyTocId] = useState<string>('');
  const pageShellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const applySystemTheme = () => {
      const isDark = Boolean(
        window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      );
      const resolved = isDark ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', resolved);
      syncFaviconWithTheme(resolved);
    };

    applySystemTheme();
    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    if (!mq) return;

    if (mq.addEventListener) {
      mq.addEventListener('change', applySystemTheme);
      return () => mq.removeEventListener('change', applySystemTheme);
    }
    mq.addListener(applySystemTheme);
    return () => mq.removeListener(applySystemTheme);
  }, []);

  useEffect(() => {
    const activeDoc = PRIVACY_POLICY_DOCUMENTS[privacyLocale];
    document.title = activeDoc.pageTitle;
    document.documentElement.lang = activeDoc.htmlLang;
  }, [privacyLocale]);

  useEffect(() => {
    const shell = pageShellRef.current;
    if (!shell) return;
    const activePane = shell.querySelector(
      `.privacy-locale-pane[data-lang="${privacyLocale}"]`
    ) as HTMLElement | null;
    if (!activePane) return;

    const items: PrivacyTocItem[] = [];
    const headerEl = activePane.querySelector('.privacy-doc-header') as HTMLElement | null;
    const titleEl = activePane.querySelector('.privacy-doc-title') as HTMLElement | null;
    if (headerEl) {
      if (!headerEl.id) headerEl.id = `privacy-doc-top-${privacyLocale}`;
      items.push({
        id: headerEl.id,
        label: titleEl?.textContent?.trim() || PRIVACY_POLICY_DOCUMENTS[privacyLocale].title,
        level: 1,
      });
    }

    const headings = activePane.querySelectorAll('.privacy-doc-body h2, .privacy-doc-body h3');
    headings.forEach((heading, idx) => {
      const el = heading as HTMLElement;
      const parentAnchor = el.closest('.privacy-section, .privacy-subsection') as HTMLElement | null;
      const targetId =
        parentAnchor?.id || el.id || `privacy-sec-${privacyLocale}-${idx + 1}`;
      if (!parentAnchor?.id && !el.id) {
        el.id = targetId;
      }
      const numEl = el.querySelector('.privacy-sec-num');
      const numText = numEl?.textContent?.trim() || undefined;
      const labelText = Array.from(el.childNodes)
        .filter((n) => n !== numEl)
        .map((n) => n.textContent || '')
        .join('')
        .trim();
      if (labelText) {
        items.push({
          id: targetId,
          label: labelText,
          number: numText,
          level: el.tagName === 'H3' ? 3 : 2,
        });
      }
    });

    setPrivacyTocItems(items);
    setActivePrivacyTocId(items[0]?.id ?? '');
    setIsPrivacyTocOpen(false);
    window.scrollTo({ top: 0 });

    const handleScroll = () => {
      if (items.length === 0) return;
      let currentId = items[0].id;
      for (const item of items) {
        const target = document.getElementById(item.id);
        if (!target) continue;
        const rect = target.getBoundingClientRect();
        if (rect.top <= 116) {
          currentId = item.id;
        }
      }
      setActivePrivacyTocId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [privacyLocale]);

  const scrollToPrivacyHeading = useCallback((targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActivePrivacyTocId(targetId);
    setIsPrivacyTocOpen(false);
  }, []);

  return (
    <div
      id="privacyPolicyPage"
      ref={pageShellRef}
      className="privacy-page-shell"
      role="document"
      aria-label={PRIVACY_POLICY_DOCUMENTS[privacyLocale].pageTitle}
      data-lang={privacyLocale}
    >
      <div className="privacy-topbar">
        <div className="privacy-topbar-left">
          <button
            type="button"
            className={`lg-btn privacy-toc-mobile-btn ${isPrivacyTocOpen ? 'is-selected' : ''}`}
            onClick={() => setIsPrivacyTocOpen((prev) => !prev)}
            aria-expanded={isPrivacyTocOpen}
            aria-controls="privacyTocSidebar"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" />
              <circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" />
              <circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>{privacyLocale === 'en-US' ? 'Contents' : '목차'}</span>
          </button>
        </div>

        <div
          role="group"
          aria-label="언어 전환 / Language"
          className="pill-group-row privacy-lang-switcher"
        >
          {(['Ko-KR', 'en-US'] as const).map((locale) => {
            const isSelected = privacyLocale === locale;
            return (
              <button
                key={locale}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setPrivacyLocale(locale)}
                className={`theme-chip ${isSelected ? 'active' : ''}`}
              >
                {locale}
              </button>
            );
          })}
        </div>
      </div>

      <main className="privacy-container">
        <div className="privacy-layout">
          <aside
            id="privacyTocSidebar"
            className={`privacy-toc-sidebar ${isPrivacyTocOpen ? 'is-open' : ''}`}
            aria-label={privacyLocale === 'en-US' ? 'Table of Contents' : '문서 목차'}
          >
            <h2 className="privacy-toc-title">
              {privacyLocale === 'en-US' ? 'Contents' : '목차'}
            </h2>
            <nav aria-label={privacyLocale === 'en-US' ? 'Table of Contents' : '문서 목차'}>
              <ul className="privacy-toc-list">
                {privacyTocItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToPrivacyHeading(item.id)}
                      className={`privacy-toc-link ${item.level === 3 ? 'is-sub' : ''} ${
                        activePrivacyTocId === item.id ? 'is-active' : ''
                      }`}
                      aria-current={activePrivacyTocId === item.id ? 'location' : undefined}
                    >
                      {item.number && <span className="privacy-toc-num">{item.number}</span>}
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {privacyTocItems.length <= 1 && (
                <p className="privacy-toc-empty">
                  {privacyLocale === 'en-US'
                    ? 'Section headings will appear here automatically.'
                    : '본문 항목이 추가되면 목차가 자동으로 표시됩니다.'}
                </p>
              )}
            </nav>
          </aside>

          <div className="privacy-sheet">
            {(['Ko-KR', 'en-US'] as const).map((locale) => {
              const doc: PrivacyPolicyDocument = PRIVACY_POLICY_DOCUMENTS[locale];
              const isActive = privacyLocale === locale;
              return (
                <article
                  key={locale}
                  className={`privacy-locale-pane ${isActive ? 'is-active' : ''}`}
                  data-lang={doc.locale}
                  lang={doc.htmlLang}
                  aria-hidden={!isActive}
                >
                  <header className="privacy-doc-header">
                    <p className="privacy-eyebrow">{doc.eyebrow}</p>
                    <h1 className="privacy-doc-title">{doc.title}</h1>
                    {doc.subtitle && <p className="privacy-doc-subtitle">{doc.subtitle}</p>}
                    {doc.meta && doc.meta.length > 0 && (
                      <dl className="privacy-meta-row">
                        {doc.meta.map((m) => (
                          <div key={m.label} className="privacy-meta-item">
                            <dt>{m.label}</dt>
                            <dd>{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </header>

                  <div className="privacy-doc-body">
                    {doc.lead && (
                      <div className="privacy-lead">
                        {(Array.isArray(doc.lead) ? doc.lead : [doc.lead]).map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    )}
                    {doc.sections.map((sec) => (
                      <section key={sec.id} id={sec.id} className="privacy-section">
                        <h2>
                          {sec.number && <span className="privacy-sec-num">{sec.number}</span>}
                          <span>{sec.title}</span>
                        </h2>
                        {sec.summary && <p className="privacy-sec-summary">{sec.summary}</p>}
                        {sec.paragraphs?.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                        {sec.items && sec.items.length > 0 && (
                          sec.ordered ? (
                            <ol>
                              {sec.items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ol>
                          ) : (
                            <ul>
                              {sec.items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          )
                        )}
                        {sec.afterParagraphs?.map((p, idx) => (
                          <p key={`after-${idx}`}>{p}</p>
                        ))}
                        {sec.table && (
                          <div className="privacy-table-wrap">
                            <table>
                              {sec.table.caption && <caption>{sec.table.caption}</caption>}
                              <thead>
                                <tr>
                                  {sec.table.headers.map((h, idx) => (
                                    <th key={idx} scope="col">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {sec.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx}>{cell}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                        {sec.callout && (
                          <aside className="privacy-callout">
                            {sec.callout.label && (
                              <div className="privacy-callout-label">{sec.callout.label}</div>
                            )}
                            <p>{sec.callout.text}</p>
                          </aside>
                        )}
                        {sec.subsections?.map((sub) => (
                          <div key={sub.id} id={sub.id} className="privacy-subsection">
                            <h3>{sub.title}</h3>
                            {sub.paragraphs?.map((p, idx) => (
                              <p key={idx}>{p}</p>
                            ))}
                            {sub.items && sub.items.length > 0 && (
                              sub.ordered ? (
                                <ol>
                                  {sub.items.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                  ))}
                                </ol>
                              ) : (
                                <ul>
                                  {sub.items.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                  ))}
                                </ul>
                              )
                            )}
                            {sub.afterParagraphs?.map((p, idx) => (
                              <p key={`sub-after-${idx}`}>{p}</p>
                            ))}
                          </div>
                        ))}
                      </section>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
