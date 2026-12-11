/** Marketing blocks. Every claim in this file must stay true for VeloTV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & TV' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'League nights, cup ties and international tournaments, each fixture listed in the TV guide so you know when to be on the sofa.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'American leagues on the national sports networks, plus game-by-game channels that appear around the fixtures.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand Prix weekends, boxing and MMA cards are filed in separate folders, so a busy Saturday needs no scrolling.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library of 200,000+ titles', text: 'Recent releases and old favourites, each with a cover, a rating and a short plot before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series in seasons and episodes', text: 'Start at the pilot or skip straight to the episode after your last one: every show is split by season.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf kept for 4K', text: 'Ultra HD channels and titles sit together, with Full HD versions close by for older TVs and slower lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international bulletins from early morning to late night, and live coverage when a story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their city affiliates, grouped by place, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and lifestyle', text: 'Nature, travel, cooking, reality and music channels for the nights without a big match.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids channels have their own folder, which most players let you separate from the adult groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Movie night for everyone', text: 'Animated features and all-ages films in the on-demand library, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when a household speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/), or request a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: `The order form types the message for you. Once payment is agreed, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and press play', text: 'Open the [guide for your device](/installation/), enter the login and let the list load. If anything blocks you, a person replies on WhatsApp.', href: '/installation/', cta: 'Find your guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('vt-college-football'), title: 'A college football game in the preview', text: 'A game plays live in the preview window while a list of US sports channels and their current programmes sits beside it.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('vt-series-wall'), title: 'A wall of series covers', text: 'Rows of series covers showing title, year and score, filed under streaming-service folders on the left.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('vt-nba-package'), title: 'NBA games, one channel each', text: 'A basketball group where every fixture gets its own numbered channel, with a full-time screen showing in the preview.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('vt-uefa-replay'), title: 'European football replays', text: 'A cup replay runs in the player while the replay channels for the competition run down the middle column.' },
  { id: 'anime-shelf', cat: 'vod', tag: 'Anime', image: S('vt-anime-shelf'), title: 'The anime shelf', text: 'A grid of anime covers in the animation folder, with the other on-demand categories listed next to it.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('vt-mlb-package'), title: 'Baseball, a channel per game', text: 'An MLB package with a pitcher mid-throw in the preview and each fixture as its own entry in the list.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('vt-sports-vip'), title: 'A studio show on a sports network', text: 'A pundit on a premium sports channel, with the numbered channels of the same group stacked on the left.' },
  { id: 'disney-shelf', cat: 'vod', tag: 'Family series', image: S('vt-disney-shelf'), title: 'Family series, sorted by service', text: 'A page of colourful family and teen series covers, each tagged with a year and a rating.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('vt-news-aerial'), title: 'A live news bulletin', text: 'A news channel with a ticker along the bottom and a column of other news channels beside it.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('vt-champions-replay'), title: 'Champions League replays', text: 'A match replay open in the player, with the numbered replay channels for the competition listed beside it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('vt-f1-interview'), title: 'Formula 1 channels', text: 'A pit-lane style interview on a racing channel, with a motorsport group and its programme lines on the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('vt-hbo-originals'), title: 'A drama from a premium group', text: 'A period drama on screen in the built-in player, beside a long column of premium network channels.' },
  { id: 'nhl-night', cat: 'sport', tag: 'Ice hockey', image: S('vt-nhl-night'), title: 'An NHL game and its timeline', text: 'Ice hockey fills the preview while the programme timeline runs along the bottom of the player.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'built-in TV guide' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: '4K where the feed has it', text: 'Many channels and titles come in 4K Ultra HD, the rest in Full HD. What you see also depends on the source, your screen and [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide in the player', text: 'In supported players the [EPG](/support/troubleshooting/#empty-guide) lists now and next, so you stop flicking through channels to find the match.' },
  { icon: 'devices', title: 'No extra box to buy', text: 'Install a player app on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use the login your app prefers. The [login types answer](${LOGIN}) explains the three in plain words.` },
  { icon: 'grid', title: 'A line-up that is easy to scan', text: 'Sport, news, films, kids and world TV are grouped by type and country, so the [channel list](/channels/) reads quickly.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'You choose how many screens play at once. The player can sit on more devices; the [plan](/pricing/) only caps simultaneous streams.' },
  { icon: 'chat', title: 'A real person replies', text: 'Write to the [support team](/support/) on WhatsApp at any hour. Someone looks at your setup and answers with a fix, not a copy-paste.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and broadband first.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you test VeloTV on your own screen before you order.' },
  { icon: 'plans', title: 'One price per card', text: '[Every plan](/pricing/) states the length, the screens and the full price. No contract, no add-ons later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from around the world.' },
];
