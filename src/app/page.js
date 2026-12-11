import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import PosterStrip from '@/components/PosterStrip';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'VeloTV – IPTV Subscription for USA, Canada & Europe';
const description =
  'VeloTV is a #1 IPTV service for the USA, Canada & Europe: 50,000+ live channels and 200,000+ VOD in 4K. The best IPTV subscription from $5.83/mo, try it free.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width photo, dark overlay, centred copy */}
      <section className="ls-hero" aria-labelledby="hero-title">
        <Image
          className="ls-hero__bg"
          src="/images/sections/vt-hero-couple.webp"
          alt="A smiling couple on a cream sofa sharing a bowl of chips and holding the remote, ready to watch VeloTV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="ls-hero__shade" aria-hidden="true" />
        <div className="container ls-hero__inner">
          <div className="ls-hero__copy">
            <p className="ls-hero__pill">{homeFrom ? `IPTV plans from ${homeFrom}` : 'Official VeloTV website'}</p>
            <h1 id="hero-title">Your whole TV line-up on one login: VeloTV, IPTV for sport, films and series</h1>
            <p className="lead">
              VeloTV puts <Link href="/channels/">50,000+ live channels</Link> and 200,000+ films and series on the screens you already own. Streams run up to 4K from servers with 99.9% uptime, in a free player app on any <Link href="/devices/">TV, stick, phone or computer</Link>, with a <Link href="/installation/">setup guide</Link> for each.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="ls-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> Help 24/7</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="VeloTV key facts">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV plans" title="Three lengths, one to three screens" id="plans-title" center>
            Every VeloTV plan includes the full [channel line-up](/channels/), the film and series library, 4K and Full HD, the TV guide and [help at any hour](/support/). The longer you commit, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title" center>
            No technician, no dish, no rented box. A [compatible device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Poster strip */}
      <section className="section section--alt" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="200,000+ films and series, a few of them shown here" id="posters-title">
            A small sample of the covers in the on-demand library. Browse by genre, season and year inside your player.
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="The line-up" title="Live TV and on demand, filed so it is easy to find" id="cats-title">
            Sport, films, news, children’s shows and world channels each have their own corner, so tonight’s match or the next episode is a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="See the app before you subscribe" id="gallery-title">
            Plain captures from a player app: live sport, news, series and film shelves. All of it comes with any [VeloTV plan](/pricing/), and the [channels page](/channels/) shows how the groups are arranged. Tap a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want this on your own TV?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask whether your favourite channel is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Size the plan to your household</h2>
              <p className="lead">
                With two or three screens, the match can play in the lounge, a series in the bedroom and a cartoon on a tablet, all at the same time under one VeloTV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the player on as many devices as you want; the plan only limits simultaneous streams</span></li>
                <li><Icon name="check" /> <span>Not sure about the length? Read the <Link href="/blog/choose-iptv-plan/">plan length guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/vt-remote-wall.webp"
                alt="A hand pointing a remote at a wall of TV channel thumbnails, showing the range of VeloTV channels"
                width={1400}
                height={952}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens already in your home" id="devices-title">
            VeloTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and every one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Resell IPTV with VeloTV and keep your own prices</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and set your own retail price. One credit covers one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} up to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> inside the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> to the VeloTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Short answers to common questions" id="faq-title">
              What buyers ask most, answered in a few lines. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two in-depth IPTV guides" id="blog-title">
            Two long, practical articles from the VeloTV team. Find them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to watch with VeloTV?"
        text="Pick a plan today, or [request a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See VeloTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Free trial on WhatsApp"
      />
    </>
  );
}
