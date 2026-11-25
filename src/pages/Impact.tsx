import { CheckCircle2, Info, Lock } from 'lucide-react';
import { href } from '../../shared/routes';
import { StatGrid } from '../components/content';
import { FundChart } from '../components/FundChart';
import { CtaLink, EmptyState, PageHeader, SectionHeading } from '../components/ui';
import { useApp } from '../lib/app-context';

export function Impact() {
  const { lang, t, content } = useApp();
  const i = t.impact;
  const stats = content.stats.filter((s) => s.verified && s.value);
  return (
    <>
      <PageHeader eyebrow={i.eyebrow} title={i.title} lead={i.lead} />

      {stats.length > 0 && (
        <section aria-labelledby="stats" className="py-16 sm:py-24">
          <div className="container-site">
            <SectionHeading id="stats" title={i.statsTitle} text={<p className="text-base text-muted">{i.statsText}</p>} />
            <div className="mt-10">
              <StatGrid stats={stats} />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="transparency" className="border-y border-line bg-white py-16 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="transparency" title={i.commitmentTitle} />
            <div className="prose-site mt-6 text-lg">
              {i.commitmentText.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-xl font-medium">{i.manageTitle}</h3>
            <ol className="mt-5 space-y-3">
              {i.manage.map((step, n) => (
                <li key={step.title} className="flex gap-4 rounded-xl bg-ivory px-5 py-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-sm text-ivory" aria-hidden>
                    {n + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{step.title}</p>
                    <p className="mt-1 text-[0.95rem] text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="tracking" className="py-16 sm:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="tracking" title={i.trackTitle} text={i.trackText} />
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {i.track.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem]">
                  <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-sage" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-3 text-sm text-muted">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brass-deep" />
              {i.trackNote}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="overview" className="border-y border-line bg-white py-16 sm:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="overview" title={i.overviewTitle} text={content.ledger.length ? i.overviewText : undefined} />
            <h3 className="mt-8 text-lg font-medium">{i.readingTitle}</h3>
            <dl className="mt-4 space-y-4 text-[0.95rem]">
              {i.reading.map((r) => (
                <div key={r.term}>
                  <dt className="text-xs font-semibold tracking-wider text-brass-deep uppercase">{r.term}</dt>
                  <dd className="mt-1">{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-8">
            {content.ledger.length ? <FundChart entries={content.ledger} /> : <EmptyState title={i.overviewTitle} text={i.overviewEmpty} />}
            <div className="mt-6 rounded-2xl bg-ivory p-6">
              <h3 className="text-base font-semibold">{i.summaryIncludesTitle}</h3>
              <ul className="mt-4 grid gap-x-6 gap-y-2 text-[0.95rem] sm:grid-cols-2">
                {i.summaryIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brass" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="privacy" className="py-16 sm:py-20">
        <div className="container-site">
          <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-8 shadow-card sm:flex-row sm:items-start">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sand text-brass-deep">
              <Lock aria-hidden className="size-5" />
            </span>
            <div>
              <h2 id="privacy" className="text-2xl font-medium">
                {i.privacyTitle}
              </h2>
              <p className="mt-3 text-lg">{i.privacyIntro}</p>
              <p className="mt-3 text-muted">{i.privacyText}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                <CtaLink to={href(lang, 'fund')} variant="text">
                  {t.home.ctaFund}
                </CtaLink>
                <CtaLink to={href(lang, 'legal')} variant="text">
                  {t.nav.legal}
                </CtaLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="closing" className="border-t border-line bg-white py-16 sm:py-20">
        <div className="container-site max-w-3xl text-center">
          <h2 id="closing" className="text-2xl font-medium sm:text-3xl">
            {i.closingTitle}
          </h2>
          <p className="mt-4 text-lg">{i.closingText}</p>
          <CtaLink to={href(lang, 'support')} variant="secondary" className="mt-8">
            {t.home.ctaDiscover}
          </CtaLink>
        </div>
      </section>
    </>
  );
}
