import Image from 'next/image';

const total = 29;
const nums = Array.from({ length: total }, (_, i) => String(i + 1).padStart(2, '0'));
const rowA = nums.slice(0, 15);
const rowB = nums.slice(15);

function Row({ items, reverse }) {
  const list = [...items, ...items];
  return (
    <div className={`marquee__row${reverse ? ' marquee__row--reverse' : ''}`}>
      <ul className="marquee__track">
        {list.map((n, i) => (
          <li key={`${n}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image src={`/images/posters/vt-poster-${n}.webp`} alt="" width={320} height={480} sizes="110px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of small movie and series posters moving sideways in opposite directions; they pause on hover. */
export default function PosterStrip() {
  return (
    <div className="marquee" role="group" aria-label="A sample of the movie and series posters in the on-demand library">
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
