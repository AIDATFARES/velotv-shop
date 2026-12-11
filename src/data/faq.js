export const faqCategories = [
  {
    id: 'basics',
    title: 'About VeloTV',
    items: [
      { q: 'What is VeloTV?', a: 'VeloTV is an IPTV service: live television, films and series that reach you over your home internet instead of through a dish, an aerial or a cable box. You install a player app on a TV, stick, phone or computer and sign in with the details we send. Each popular device has a [setup guide](/installation/).' },
      { q: 'Is the name VeloTV, Velo TV or Velo IPTV?', a: 'All three are the same service. People type VeloTV, Velo TV, Velo IPTV or VeloTV IPTV, and the official website for all of them is velotv.shop.' },
      { q: 'What is included in a plan?', a: 'Every plan opens 50,000+ live channels, 200,000+ films and series, 4K and Full HD streams and an EPG TV guide. Plans only differ in length and in how many screens can play together. The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Can I test VeloTV before buying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can check the picture on your own TV and connection first.' },
      { q: 'Which regions is it made for?', a: 'The service is built for homes in the USA, Canada and Europe, and the line-up also carries channels from many other parts of the world. Live elsewhere? [Ask first](/contact/) and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'You can take 3, 6 or 12 months, on 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price and the price per month on every card.' },
      { q: 'What is a screen?', a: 'A screen is one device that is playing right now. You can put the player on as many devices as you like; the plan only limits how many stream at the same time.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes. Two screens on the same length cost 10% less than two one-screen plans, which helps shared households.' },
      { q: 'Can I add a screen or extend later?', a: 'In most cases, yes. [Write to the team](/contact/) with your current plan and they explain how to add a screen or add months.' },
      { q: 'Does my plan renew by itself?', a: 'No. This website keeps no card details, so nothing is taken automatically. You decide when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which devices work?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each one.' },
      { q: 'Which player app should I choose?', a: 'It depends on your device. When you order, we name a player that runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each kind of app asks for.' },
      { q: 'Can I use it while travelling?', a: 'Yes. The login works on any internet connection, as long as you stay inside the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address on WhatsApp. The [login types answer](/support/getting-started/#login-types) explains the differences.' },
      { q: 'Is setup complicated?', a: 'It takes a few minutes: install a player, type in the login and wait for the list to load. Follow the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Does the TV guide come with the plan?', a: 'Yes, the EPG is included and shows now and next in players that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) normally solves it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps and switches your line on in the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault keeps you from watching and we cannot solve it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Plan on roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through the checks in order.' },
      { q: 'A single channel will not open. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Day and night. A real person answers WhatsApp messages about setup, playback and your account around the clock.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. No charge, no card requested. You pay only if you choose a [plan](/pricing/) afterwards.' },
  { q: 'What do I get during the trial?', a: 'Test access to the same line-up that paying customers have, so you can check live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How many days is it?', a: 'The team states the exact length in the WhatsApp chat when it sends the access. It is long enough to try your favourite channels and your broadband.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, play a 4K title, look at the TV guide and use the app on the device you will really watch on. If something stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I request it?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers already typed, and you just press send.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line uses 12 credits; a 3-month, two-screen line uses 6.' },
  { q: 'Who decides the retail price?', a: 'You do, to fit your own market. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I open a panel?', a: 'Pick a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. VeloTV supports you, the reseller, on WhatsApp around the clock, and your customers can read the public [setup guides](/installation/).' },
];
