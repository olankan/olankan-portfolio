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
    role: 'Tradefaire · Founder',
    dates: '2026 | Flutter, Supabase',
    summary:
      'Our app store update stalled before a planned in-person seller drive. Instead of postponing, I had the team bring every native feature to the web app. The drive went ahead and about 50 sellers joined.',
  },
  {
    company: 'Subscription billing across both stores',
    role: 'Neospend · Lead Flutter Mobile Engineer',
    dates: '2025 | Google Play Billing, StoreKit',
    summary:
      'Built purchase and mid-cycle plan changes on Android and iOS, including proration and StoreKit account tokens. Paid conversion rose 18%.',
  },
  {
    company: 'Native capture under Flutter',
    role: 'SingleEye Technologies · Freelance',
    dates: '2025 – 2026 | Flutter, native Android and iOS',
    summary:
      'Flutter can’t record device activity in the background, so I wrote native bridges for both platforms behind one Flutter codebase.',
  },
];

window.PORTFOLIO_EXPERIENCE = window.PORTFOLIO_SELECTED_EXPERIENCE.concat(
  window.PORTFOLIO_ADDITIONAL_EXPERIENCE
);

// Compact role list for the info page. Mirrors the CV.
window.PORTFOLIO_ROLES = [
  { company: 'OneFlare Technologies', role: 'Software Engineer', dates: '2025 – Present', line: 'Built Platera, a restaurant POS with real-time sync across terminals.' },
  { company: 'Tradefaire', role: 'Founder & Lead Mobile Engineer', dates: '2025 – Present', line: 'Social commerce marketplace in Flutter and Supabase, in beta on both stores and the web.' },
  { company: 'Neospend Technologies', role: 'Lead Flutter Mobile Engineer', dates: '2025 – 2026', line: 'Sole frontend engineer on a personal finance app.' },
  { company: 'Independent Contractor', role: 'Freelance Engineer', dates: '2024 – 2026', line: 'AR navigation, translation, delivery, and fintech builds for clients in the US, Canada, and Nigeria.' },
  { company: 'Memscribe Technologies', role: 'Lead Mobile Engineer', dates: '2023 – 2025', line: 'Led Flutter development of Memberpod.' },
  { company: 'Kuadratik Technologies', role: 'Flutter Mobile Engineer', dates: '2023 – 2024', line: 'EdTech platform used by 20+ schools.' },
  { company: 'DevEngine Technologies', role: 'Flutter Mobile Engineer', dates: '2021 – 2023', line: 'Intern to engineer; 8 client apps shipped.' },
];

// Key skills for the toolkit row on the info page.
window.PORTFOLIO_SKILLS = ['Flutter', 'Dart', 'Kotlin', 'Native bridges', 'React', 'TypeScript', 'Riverpod', 'Clean Architecture', 'Supabase', 'Firebase', 'Socket.IO', 'Paystack', 'StoreKit', 'Three.js', 'CI/CD'];
