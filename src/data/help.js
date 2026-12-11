/**
 * VeloTV help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Start here',
    seoTitle: 'VeloTV Help: Ordering, Logins and Your First Channel',
    metaDescription: 'VeloTV first steps: the best IPTV subscription starts with a WhatsApp order, an Xtream, M3U or MAG login and a player app for 50,000+ live channels.',
    intro: 'Everything for your first day: how an order works, which login you will receive, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Pick a length and a number of screens on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice typed out, so all that is left is pressing send.',
          'A VeloTV team member answers in that chat, confirms the total and the way to pay, and then activates your line. The website itself never takes a payment.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which one do I get?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most current players prefer it, because it brings the channel groups, the guide, films and series in one go.',
          'An **M3U link** is a single web address holding the whole playlist, useful for VLC, older apps and some Smart TV players. A **MAG portal** is an address typed into a MAG box, which identifies your box by its MAC address.',
          'Tell us which device you own and we send the login that fits it. Every [device guide](/installation/) shows where the details go.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'VeloTV plays inside player apps written by independent developers. The right one depends on your hardware, so the team names a player that currently works well on your model.',
          'Once it is installed, follow the [guide for your device](/installation/). You can put the player on as many devices as you want; your plan only caps how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as sent. Usernames and passwords are case-sensitive, and even one trailing space brings an error. The first load fetches the channel list and the guide, which may take a minute or two.',
          'When it finishes, star the channels you watch most so they rise to the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Requesting the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels that matter to you. WhatsApp opens with your answers ready to send.',
          'Test access reaches you in the chat at no cost, and you only pick a plan if you are happy. The [plan length guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'VeloTV Fixes: Buffering, Login Errors and Empty Guide',
    metaDescription: 'VeloTV troubleshooting for the #1 IPTV service: fix buffering, a rejected login, a blank TV guide, a dead channel or a crashing app, with 24/7 support.',
    intro: 'Quick fixes for the problems we see most often. When none of them works, the team replies on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then replace Wi-Fi with a network cable. While you test, pause downloads, console updates and any other streams in the house.',
          'Also count the screens in your plan: a phone or a second TV left playing in another room uses one. The [buffering guide](/blog/fix-iptv-buffering/) takes you through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Enter the details by hand instead of pasting them. Watch for capital letters, a zero that is actually the letter O, and a server address missing its http:// or its port number.',
          'Still refused? Send a photo of the screen to the [team](/contact/) and we check the line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed listing what is on now and next. It often appears a few minutes after the first sign-in. Look for Refresh EPG or Update guide in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would suit you better, and check the date, time and time zone on the device.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not open',
        body: [
          'Try two or three other channels. If they play, the fault is limited to that channel, so send us its exact name and the group it sits in.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, an almost full stick is the typical cause.',
          'If it keeps closing, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'VeloTV Billing: Renewals, Extra Screens and Refunds',
    metaDescription: 'VeloTV billing help for the best IPTV subscription: renewals, extra screens and the 5-day refund window. Plans from $35 and no automatic renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew on their own, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you can ask for a refund. The exact terms sit in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
