import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'VeloTV About Us – The IPTV Team Behind the Service';
const description =
  'VeloTV is a best-value IPTV service for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD in 4K, a free trial and 24/7 WhatsApp help. Meet the team.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are published on this site, so you buy with the full picture.' },
  { icon: 'devices', title: 'Your own hardware', text: 'VeloTV plays on the [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you read only the steps that apply.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Your message reaches a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About VeloTV"
        lead="VeloTV, which some people write as Velo TV or Velo IPTV, is a [4K IPTV service](/features/) for viewers who want live TV, sport and films when it suits them, with no cable contract, no dish and no technical know-how needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/vt-series-wall.webp" alt="VeloTV player showing a wall of series covers with years and scores" width={1920} height={952} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What VeloTV gives you</h2>
            <p>
              VeloTV delivers live channels and an on-demand library over your internet connection, in up to 4K. Put a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the full line-up shows up, ordered by genre and country.
            </p>
            <h2>How the service is shaped</h2>
            <p>
              Few homes still share one screen. A match fills the lounge TV, a drama plays on a tablet and the news runs on a phone, often at once. VeloTV is built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that does not assume you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="VeloTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What we stand for" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Made for the USA, Canada and Europe</h2>
            <p>
              VeloTV serves viewers in the USA, Canada and Europe, with national and local channels from those regions beside packages from the rest of the world. Hunting for something specific? Read the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer VeloTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs.
            </p>
            <h2>Content owners</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/vt-college-football.webp" alt="VeloTV player with a live college football game and a list of US sports channels" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Questions before you buy?" text="Write to us on WhatsApp first. Many answers already wait in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
