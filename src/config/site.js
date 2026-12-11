/**
 * VeloTV — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for VeloTV.
 */

export const site = {
  name: 'VeloTV',
  shortName: 'VeloTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Velo TV', 'Velo IPTV', 'VeloTV IPTV', 'Velo TV IPTV', 'Velotv', 'velotv.shop'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-11',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.velotv.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV for the screens you already own: live sport, news, films and series in up to 4K, from a single login.',
  description:
    'VeloTV brings the USA, Canada and Europe a #1 IPTV service and the best IPTV subscription value, with 50,000+ live channels, 200,000+ VOD movies and series in 4K, a free trial and 24/7 support.',
  ogImage: '/og/velotv-share.png',
  themeColor: '#121314',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi VeloTV, which plan would you suggest for my household?',
  header: 'Hi VeloTV, quick question before I order.',
  support: 'Hi VeloTV, my setup is not working yet and I would like some help.',
  help: (topic) => `Hi VeloTV, your help article "${topic}" did not fully solve it for me.`,
  installation: (device) => `Hi VeloTV, I am setting up on a ${device}. Can you guide me?`,
  plan: (planLabel, devices) =>
    `Hi VeloTV, I want the ${planLabel} plan on ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi VeloTV, I want the ${planLabel} plan on ${devices} screen${devices > 1 ? 's' : ''} (${price}). What is the next step?`,
  channels: 'Hi VeloTV, is a channel I follow part of your line-up? I will send the name.',
  category: (name) => `Hi VeloTV, what is included in the ${name} section?`,
  freeTrial: 'Hi VeloTV, I would like a free trial to test the picture on my own TV.',
  reseller: (credits, price) =>
    credits
      ? `Hi VeloTV, I would like the ${credits}-credit reseller pack (${price}).`
      : 'Hi VeloTV, please send me the reseller programme details.',
  resellerDemo: 'Hi VeloTV, can you show me the reseller panel before I buy credits?',
  footer: 'Hi VeloTV, I have a question for the team.',
};
