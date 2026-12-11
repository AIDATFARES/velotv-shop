import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'VeloTV on a Firestick or Fire TV: download a player from the Amazon Appstore, type your Xtream or M3U login and open 50,000+ channels in up to 4K.',
  'android-tv': 'VeloTV on Android TV and Google TV: add a Google Play player, sign in once and get live channels plus 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'VeloTV on a Samsung Smart TV without extra hardware: choose a Tizen player in Samsung Apps, link your playlist and watch in 4K with a TV guide.',
  'lg-tv': 'VeloTV on an LG Smart TV: install a webOS player from the LG Content Store, link your playlist and stream sport, news and films, with common fixes.',
  'apple-tv': 'VeloTV on Apple TV in a few clear steps: get a tvOS player from the App Store, sign in with the Siri Remote and watch live channels and 4K films.',
  mag: 'VeloTV on a MAG box: send the MAC address, type the portal URL, restart and the channel list loads with its guide. Includes error fixes and 24/7 WhatsApp help.',
  iphone: 'VeloTV on iPhone and iPad: install an App Store player, sign in and carry live TV and series with you, then AirPlay it to the TV when you are home.',
  android: 'VeloTV on Android phones and tablets: add a Google Play player, sign in and watch channels and films anywhere, or cast to your TV with a single tap.',
  windows: 'VeloTV on a Windows PC: stream live channels and 4K films through a Microsoft Store player or through VLC with your M3U link, plus step-by-step fixes.',
  mac: 'VeloTV on a Mac: turn a MacBook or iMac into your TV with a native player or VLC, 50,000+ live channels and 200,000+ titles. Simple setup steps included.',
};

const guideTitle = (name) => {
  const long = `VeloTV on ${name} – Install & Sign-In Guide`;
  return long.length <= 60 ? long : `VeloTV on ${name} – Setup Guide`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `VeloTV setup guide for ${g.device.seoName || g.device.name}: add a player, type your login and watch 50,000+ channels, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Guide me on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need first</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Installing VeloTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>If something goes wrong on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short}: frequently asked</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck somewhere?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or browse the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">More links</p>
              <ul>
                <li><Link href="/devices/">All devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U or MAG?</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready for VeloTV on ${g.device.short}?`}
        text="Pick a [VeloTV plan](/pricing/) or [request a free trial](/free-trial/). Your login reaches you on WhatsApp once the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Ask the team"
      />
    </>
  );
}
