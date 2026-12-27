// Mirrors the CV (Olankan_Odeyemi_CV.pdf): same roles, dates, order and figures.
window.PORTFOLIO_SELECTED_EXPERIENCE = [
  {
    company: 'OneFlare Technologies',
    role: 'Software Engineer',
    dates: "Contract, then full-time | 04/'25 – Present | Remote",
    summary:
      'Joined as a contractor; now full-time. Built Platera in React and Flutter, a restaurant and in-store POS platform with table service, thermal printing, Socket.IO sync across terminals, and inventory and staff management. Live on the web across 12 venues, with mobile apps awaiting store release.',
    linkUrl: 'https://app.plateraapp.com',
    linkLabel: 'View Platera',
  },
  {
    company: 'Tradefaire',
    role: 'Founder & Lead Mobile Engineer',
    dates: "Founder | 06/'25 – Present | Lagos, Nigeria",
    summary:
      'Founded and built a social commerce marketplace in Flutter and Supabase, live in beta on Google Play, the App Store, and the web. Shipped multi-vendor storefronts, seller KYC, inventory, order management, escrow checkout, and Paystack wallet funding, and cut web app load times by 35%. I own product, UX, and engineering decisions and lead a team of four.',
    linkUrl: 'https://shop.tradefaire.app',
    linkLabel: 'View Tradefaire',
  },
  {
    company: 'Independent Contractor',
    role: 'Freelance Flutter Engineer',
    dates: "Part-time contracts | 02/'24 – 11/'26 | Remote",
    summary:
      'Part-time contract builds, alongside my main roles, for clients in the US, Canada, and Nigeria.<br><br>' +
      '<strong>fplaces, Canada (Jun – Nov 2026):</strong> an indoor AR navigation PWA (TypeScript, Mappedin JS, 8th Wall, Three.js) for large venues, combining 2D map navigation with camera-based AR directions, a venue-scoped live feed, and venue tools for QR entry points, map management, and crowd-flow insights.<br><br>' +
      '<strong>Echo (Nov 2025 – Jun 2026):</strong> voice, text, and SMS translation, with a team of three, for a pre-release AI app covering major African languages, including a system-wide Android translation overlay.<br><br>' +
      '<strong>SingleEye Technologies (Dec 2025 – Apr 2026):</strong> a Flutter accountability app with Android and iOS native bridges for background activity capture, local caching, and partner reports.<br><br>' +
      '<strong>Dreacot Digital (Aug – Nov 2025):</strong> Dreacot Delivery (courier booking, live tracking, Paystack payments) and Garm Island (guest cart, Paystack checkout, order tracking).<br><br>' +
      '<strong>Product Square, Texas (Feb – Aug 2024):</strong> Flutter features for a microfinance platform (onboarding, invoicing, loans, payments, reporting) with Riverpod and Firebase.',
  },
  {
    company: 'Neospend Technologies',
    role: 'Lead Flutter Mobile Engineer',
    dates: "Contract, full-time hours | 04/'25 – 01/'26 | Ontario, Canada (Remote)",
    summary:
      'Sole frontend developer, owning the Flutter client for Android and iOS: Plaid bank linking, budgets, bills, spending insights, and the Neo AI transaction-query UI. Implemented subscription billing across platforms, including plan changes, Android proration, and StoreKit account tokens, lifting paid conversion by 18%. Set up Firebase Cloud Messaging and Crashlytics, holding a 99.5% crash-free rate.',
  },
];

window.PORTFOLIO_ADDITIONAL_EXPERIENCE = [
  {
    company: 'Memscribe Technologies',
    role: 'Lead Mobile Engineer',
    dates: "Full-time | 10/'23 – 04/'25 | Lagos, Nigeria",
    summary:
      'Led Flutter development of Memberpod, a membership platform for community admins covering attendance, communications, and events. Contributed to Autofixr (mechanic booking, launched publicly in December 2024 with national press coverage) and EventPadi (ticketing, RSVPs, QR and offline check-in).',
  },
  {
    company: 'Kuadratik Technologies',
    role: 'Flutter Mobile Engineer',
    dates: "Contract, full-time hours | 09/'23 – 03/'24 | Ontario, Canada (Remote)",
    summary:
      'Part of a four-developer team on an EdTech platform used by 20+ schools. Built attendance tracking and digitized school workflows, saving 10 hours of admin work per school each week, and contributed to transport routing.',
  },
  {
    company: 'DevEngine Technologies',
    role: 'Flutter Mobile Engineer',
    dates: "Intern, then full-time | 01/'21 – 10/'23 | Lagos, Nigeria",
    summary:
      'Began as an intern in January 2021 and was promoted in 2023. Built 8 Flutter apps for education and business clients, from brief through release.',
  },
];

// Short engineering write-ups shown above the experience list on the info page.
// Facts only from the CV and project pages; no figures that aren't on the CV.
window.PORTFOLIO_CASE_STUDIES = [
  {
    company: 'Launching on the web when the stores said wait',
    role: 'Tradefaire · Founder & Lead Engineer',
    dates: "2026 | Flutter, Supabase, Paystack",
    summary:
      '<strong>Problem:</strong> we had a public, in-person seller drive planned at local markets and trade fairs, and the app store review for our update had not cleared in time.<br><br>' +
      '<strong>What I did:</strong> instead of postponing, I had the team bring every native feature to the web app, from storefronts to checkout and wallet funding, so sellers could sign up in the browser on the day.<br><br>' +
      '<strong>Result:</strong> the outreach went ahead and about 50 sellers joined in person.',
    linkUrl: 'project.html?id=tradefaire',
    linkLabel: 'Read the Tradefaire project',
  },
  {
    company: 'An architecture a small team can grow into',
    role: 'Tradefaire · Founder & Lead Engineer',
    dates: "2025 – Present | Flutter, Riverpod, Supabase",
    summary:
      '<strong>Problem:</strong> a multi-vendor marketplace with escrow, seller KYC, inventory, and orders gets tangled fast when several people build it at once.<br><br>' +
      '<strong>What I did:</strong> split the app into feature areas, each with its own Riverpod providers, kept UI separate from domain logic, and put unit tests on the core modules.<br><br>' +
      '<strong>Result:</strong> the marketplace runs on Android, iOS, and the web, and I cut load times on the web app by 35%.',
  },
  {
    company: 'Subscription billing across both stores',
    role: 'Neospend · Lead Flutter Mobile Engineer',
    dates: "2025 | Flutter, Google Play Billing, StoreKit",
    summary:
      '<strong>Problem:</strong> paid plans had to behave the same on Android and iOS, including upgrades and downgrades in the middle of a billing cycle.<br><br>' +
      '<strong>What I did:</strong> built the purchase and plan-change flows in the Flutter client, handled Android proration on plan changes, and attached StoreKit account tokens so each App Store purchase maps to the right Neospend account.<br><br>' +
      '<strong>Result:</strong> paid conversion rose 18%.',
  },
  {
    company: 'Native background capture under Flutter',
    role: 'SingleEye Technologies · Freelance Flutter Engineer',
    dates: "Dec 2025 – Apr 2026 | Flutter, native Android and iOS",
    summary:
      '<strong>Problem:</strong> an accountability app has to record device activity in the background, which Flutter cannot do on its own on either platform.<br><br>' +
      '<strong>What I did:</strong> wrote Android and iOS native bridges for background activity capture, cached captured activity locally, and fed it into the reports accountability partners receive.<br><br>' +
      '<strong>Result:</strong> one Flutter codebase with native capture on both platforms.',
  },
  {
    company: 'Real-time sync across POS terminals',
    role: 'OneFlare Technologies · Software Engineer',
    dates: "2025 – Present | React, Flutter, Socket.IO",
    summary:
      '<strong>Problem:</strong> a restaurant runs several terminals at once, and every one of them has to agree on open tables, orders, and stock.<br><br>' +
      '<strong>What I did:</strong> built Platera in React and Flutter with Socket.IO sync between terminals, table service, thermal receipt printing, and inventory and staff management.<br><br>' +
      '<strong>Result:</strong> live on the web across 12 venues, with the mobile apps awaiting store release.',
    linkUrl: 'project.html?id=platera',
    linkLabel: 'Read the Platera project',
  },
];

window.PORTFOLIO_EXPERIENCE = window.PORTFOLIO_SELECTED_EXPERIENCE.concat(
  window.PORTFOLIO_ADDITIONAL_EXPERIENCE
);

// Milestones for the career journey on the info page.
window.PORTFOLIO_JOURNEY = [
  { year: 'At 18', title: 'First lines of code', text: 'Started with HTML, CSS, and JavaScript, building small sites to see how the web worked.' },
  { year: '2021', title: 'Intern at DevEngine', text: 'Joined as a Flutter intern while still studying Computer Science, and went on to build 8 client apps from brief to release.' },
  { year: '2023', title: 'Promoted, graduated, HNGx finalist', text: 'Promoted at DevEngine, finished my B.Sc. with Second Class Upper honours, and made the final 44 of HNGx from 12,000+ mobile developers.' },
  { year: '2023', title: 'Lead Mobile Engineer at Memscribe', text: 'Led Flutter development of Memberpod, and took on remote work for teams in Ontario and Texas.' },
  { year: '2024', title: 'ALX Software Engineering', text: 'Completed a 12-month program in C, Unix, data structures, and object-oriented design, with a front-end specialization.' },
  { year: '2025', title: 'Sole frontend engineer, then founder', text: 'Owned the Neospend client for Android and iOS, joined OneFlare to build Platera, and founded Tradefaire.' },
  { year: '2026', title: 'Top 5%, and work beyond mobile', text: 'Certified top 5% by RocketDevs, and shipped an indoor AR navigation web app in TypeScript and Three.js.' },
];

// Grouped skills for the technical toolkit on the info page. Mirrors the CV.
window.PORTFOLIO_SKILLS = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Kotlin', 'Android and iOS native bridges'] },
  { group: 'Web', items: ['JavaScript', 'TypeScript', 'React', 'Vite', 'Flutter Web', 'PWAs'] },
  { group: 'Architecture', items: ['Clean Architecture', 'MVVM', 'Riverpod', 'Provider'] },
  { group: 'Backend and data', items: ['Supabase', 'Firebase', 'REST', 'Socket.IO', 'SQLite', 'Hive', 'Isar'] },
  { group: 'Payments', items: ['Paystack', 'RevenueCat', 'StoreKit', 'Android in-app billing', 'Plaid'] },
  { group: 'AR and maps', items: ['8th Wall', 'Three.js', 'MediaPipe', 'Mappedin JS', 'Google Maps'] },
  { group: 'Delivery', items: ['Unit, widget, and integration tests', 'GitHub Actions CI/CD', 'Play Console', 'App Store Connect'] },
];
