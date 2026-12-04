import { preload } from 'react-dom';
import JsonLd from '@/components/JsonLd';
import PageShell from '@/components/PageShell';
import Rich from '@/components/Rich';
import DemoVideo from '@/components/home/DemoVideo';
import HeldRequest from '@/components/home/HeldRequest';
import InstallBox from '@/components/home/InstallBox';
import Shot from '@/components/home/Shot';
import { localizeLinks } from '@/components/content/ContentSections';
import '@/components/home/home.css';
import { getSiteCopy } from '@/app/i18n';
import { localeHref, type Locale } from '@/app/i18n/locales';
import { BASE_PATH, CHROME_STORE_URL, REPO_URL } from '@/app/site';
import { faqPage, organization, softwareApplication } from '@/app/seo/jsonld';

/** Demo poster in both widths; DemoVideo shows it as a responsive <picture> (the LCP image). */
const poster = (ext: 'avif' | 'webp') => `${BASE_PATH}/assets/demo-poster-640.${ext} 640w, ${BASE_PATH}/assets/demo-poster-1280.${ext} 1280w`;
const POSTER_SIZES = '(min-width: 1120px) 1088px, calc(100vw - 2rem)';
const AGENTS = ['Claude Code', 'Codex', 'Gemini CLI', 'Antigravity', 'Cursor', 'VS Code'];

/** Druzhe vs Claude in Chrome (both Sonnet) from docs/bench/2026-12-03-v2-matrix.md, for the first three stats. */
const BARS: [druzhe: number, cic: number][] = [
  [10.5, 36.0],
  [0.037, 0.054],
  [6.0, 13.3],
];

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale);
  const c = copy.home;
  // Copy links to site paths like (/privacy/); point them at this locale under the base path
  const local = (text: string) => localizeLinks(text, locale);
  const extensionHref = CHROME_STORE_URL || localeHref(locale, '/docs/install/');
  // Only browsers that take the <picture>'s AVIF source fetch this; the rest load the WebP <img>
  preload(`${BASE_PATH}/assets/demo-poster-1280.avif`, {
    as: 'image',
    type: 'image/avif',
    imageSrcSet: poster('avif'),
    imageSizes: POSTER_SIZES,
    fetchPriority: 'high',
  });

  const install = <InstallBox label={c.installLabel} tabs={c.installTabs} copy={copy.common.copy} copied={copy.common.copied} fallback={copy.common.copyFallback} />;

  return (
    <PageShell locale={locale} path="/">
      <JsonLd nodes={[softwareApplication(locale, c.appDescription), organization(), faqPage(c.faq)]} />

      <section className="home-hero" aria-labelledby="hero-h">
        <div className="wrap home-hero-text">
          <h1 id="hero-h">{c.heroTitle}</h1>
          <p className="home-lede">
            <Rich text={local(c.heroLede)} />
          </p>
          {install}
          <div className="home-actions">
            <a className="btn btn-primary" href={extensionHref}>
              {c.installExtension}
            </a>
            <a className="btn btn-secondary" href={REPO_URL} rel="noopener">
              <GitHubMark />
              {c.github}
            </a>
          </div>
        </div>
        <div className="wrap">
          <DemoVideo poster={{ avif: poster('avif'), webp: poster('webp'), sizes: POSTER_SIZES }} label={c.videoLabel} play={c.videoPlay} pause={c.videoPause} />
        </div>
      </section>

      <section className="wrap works" aria-labelledby="works-h">
        <h2 id="works-h" className="works-title">
          {c.worksWith}
        </h2>
        <ul className="works-list">
          {AGENTS.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <p className="works-more">
          <Rich text={local(c.worksWithMore)} />
        </p>
      </section>

      <section id="connected" className="wrap home-section reveal" aria-labelledby="connected-h">
        <Head kicker={c.connected.kicker} title={c.connected.title} id="connected-h" body={local(c.connected.body)} />
        <div className="frame">
          <Shot name="ui-connected" width={1600} height={800} alt={c.connected.imageAlt} />
        </div>
      </section>

      <section id="how" className="wrap home-section reveal" aria-labelledby="how-h">
        <Head kicker={c.steps.kicker} title={c.steps.title} id="how-h" />
        <ol className="steps">
          {c.steps.items.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>
                <Rich text={local(s.body)} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section id="approvals" className="home-band" aria-labelledby="approvals-h">
        <div className="wrap home-section reveal">
          <Head kicker={c.approvals.kicker} title={c.approvals.title} id="approvals-h" body={local(c.approvals.body)} />
          <HeldRequest
            youSee={c.approvals.youSee}
            modelSees={c.approvals.modelSees}
            held={c.approvals.held}
            deny={c.approvals.deny}
            approve={c.approvals.approve}
          />
          <ul className="points">
            {c.approvals.points.map((p) => (
              <li key={p}>
                <Rich text={local(p)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="flows" className="wrap home-section reveal" aria-labelledby="flows-h">
        <Head kicker={c.flows.kicker} title={c.flows.title} id="flows-h" body={local(c.flows.body)} />
        <ul className="cards">
          {c.flows.items.map((f, i) => (
            <li key={f.title} className="card">
              <FlowIcon index={i} />
              <h3>{f.title}</h3>
              <p>
                <Rich text={local(f.body)} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="numbers" className="wrap home-section reveal" aria-labelledby="numbers-h">
        <Head kicker={c.numbers.kicker} title={c.numbers.title} id="numbers-h" body={local(c.numbers.body)} />
        <ul className="stats">
          {c.numbers.stats.map((s, i) => (
            <li key={s.label} className={i === 3 ? 'stat stat-held' : 'stat'}>
              <p className="stat-value">
                {s.value} <span className="stat-label">{s.label}</span>
              </p>
              <p className="stat-detail">
                <Rich text={local(s.detail)} />
              </p>
              {BARS[i] && <Bars values={BARS[i]} />}
            </li>
          ))}
        </ul>
        <p className="stats-source">
          <Rich text={local(c.numbers.source)} />
        </p>
      </section>

      <section id="safety" className="wrap home-section reveal" aria-labelledby="safety-h">
        <Head kicker={c.safety.kicker} title={c.safety.title} id="safety-h" />
        <ul className="checks">
          {c.safety.items.map((s) => (
            <li key={s}>
              <Rich text={local(s)} />
            </li>
          ))}
        </ul>
        <p className="home-more">
          <Rich text={local(c.safety.more)} />
        </p>
      </section>

      <section id="faq" className="wrap home-section home-faq" aria-labelledby="faq-h">
        <h2 id="faq-h">{c.faqTitle}</h2>
        <div>
          {c.faq.map((f) => (
            <details key={f.q} className="faq">
              <summary>{f.q}</summary>
              <p>
                <Rich text={local(f.a)} />
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap" aria-labelledby="cta-h">
        <div className="cta">
          <h2 id="cta-h">{c.cta.title}</h2>
          <p>
            <Rich text={local(c.cta.body)} />
          </p>
          {install}
          <div className="home-actions">
            <a className="btn btn-primary" href={extensionHref}>
              {c.installExtension}
            </a>
            <a className="btn btn-secondary" href={REPO_URL} rel="noopener">
              <GitHubMark />
              {c.github}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Head({ kicker, title, id, body }: { kicker: string; title: string; id: string; body?: string }) {
  return (
    <header className="home-head">
      <p className="kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {body && (
        <p className="home-head-body">
          <Rich text={body} />
        </p>
      )}
    </header>
  );
}

/** Druzhe and Claude in Chrome side by side; shorter is better for every bar here. */
function Bars({ values: [druzhe, cic] }: { values: [number, number] }) {
  const max = Math.max(druzhe, cic);
  return (
    <div className="bars" aria-hidden="true">
      <span className="bar-name">Druzhe</span>
      <span className="bar bar-us" style={{ width: `${(druzhe / max) * 100}%` }} />
      <span className="bar-name">Claude in Chrome</span>
      <span className="bar" style={{ width: `${(cic / max) * 100}%` }} />
    </div>
  );
}

function FlowIcon({ index }: { index: number }) {
  const paths = [
    // replay
    'M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4',
    // schedule
    'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    // export / import
    'M7 4v13M3 13l4 4 4-4M17 20V7M13 11l4-4 4 4',
  ];
  return (
    <svg className="card-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={paths[index] ?? paths[0]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}
