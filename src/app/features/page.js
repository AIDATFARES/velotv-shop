import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'VeloTV Features: 4K, TV Guide, VOD, Multi-Screen';
const description =
  'VeloTV features in the best IPTV subscription: 50,000+ channels, 200,000+ VOD in 4K, an EPG TV guide, Xtream, M3U and MAG logins, up to 3 screens, 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels that are quick to browse',
    text: 'Each channel belongs to a genre or country group and shows what is on right now. Jump between sport, news and entertainment with the remote, and pin favourites to the top.',
    points: ['50,000+ live channels', 'Now and next for every channel in the guide', 'Favourites and recent channels in most players'],
    image: '/images/player/vt-uefa-replay.webp',
    alt: 'VeloTV player with a European football replay in the preview and a list of replay channels beside it',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live can wait',
    text: 'Films and series live in their own sections with covers and ratings. Episodes are split by season, and most players resume at the minute you stopped.',
    points: ['Films and full series', 'Covers, ratings and short plots', 'Resume playback in most apps'],
    image: '/images/player/vt-series-wall.webp',
    alt: 'VeloTV player showing rows of series covers from the on-demand library',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for TV, laptop and phone',
    text: 'Install the player on every device in the house. Your plan decides how many stream together, so a match, a drama and a cartoon can run at once.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'A separate setup guide per device'],
    image: '/images/player/vt-sports-vip.webp',
    alt: 'VeloTV player with a sports studio show on a premium channel group',
    w: 1920,
    h: 946,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What every VeloTV subscription includes"
        lead="VeloTV combines live channels, a 200,000+ VOD library, a TV guide and three login options in a single subscription. This page explains what each part means in daily use, so you know what you are buying before you open the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight things in every VeloTV plan" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send the login that fits your device. The [login types answer](/support/getting-started/#login-types) describes each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads channel groups, the TV guide and the on-demand library together, so most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Request a [free trial](/free-trial/), or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
