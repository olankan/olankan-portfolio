window.renderPhoneMock = function (src) {
  return (
    '<div class="project-phone">' +
      '<div class="project-phone-screen">' +
        '<img src="' + src + '" alt="">' +
      '</div>' +
      '<img class="project-phone-bezel" src="assets/images/iphone.webp" alt="">' +
    '</div>'
  );
};

window.renderProjectPhones = function (images, count) {
  return (images || []).slice(0, count).map(window.renderPhoneMock).join('');
};

window.projectOverviewMeta = function (project) {
  const source = String(project.cardCompany || project.company || '');
  const yearMatch = source.match(/'(\d{2})/);
  const year = yearMatch ? '20' + yearMatch[1] : '';
  const team = source.replace(/,?\s*'?\d{2}.*$/, '').trim() || 'Independent';
  const isWeb = /TypeScript|Vite|PWA/i.test(project.technology || '');

  return {
    roleTitle: project.roleTitle || (isWeb ? 'Frontend Developer' : 'Flutter Developer'),
    roleDetail: project.roleDetail || 'Architecture, Interaction Design, Product Engineering',
    team: project.team || team,
    year: year,
    timelineLead: project.timelineLead || 'Shipped',
    timelineStatus: project.timelineStatus || (year ? 'Launched in ' + year : source),
    credit: team + (year ? ' — ' + year : ''),
  };
};

window.PORTFOLIO_PROJECTS = [
{
    id: 'neospend',
    name: 'Neospend',
    company: "NeoSpend '25",
    cardCompany: "NeoSpend, '25",
    cardDescription: 'A personal finance app for bank linking, budgets, bills, and AI transaction queries.',
    colorClass: 'neospend',
    moreInfo:
      'NeoSpend is a personal finance app that links bank accounts through Plaid, then helps users budget, track bills, and inspect spending. Premium unlocks deeper insights and Neo AI, which answers natural-language questions about transactions.',
    technology:
      'Flutter, Dart, Riverpod, GetIt, go_router, Dio, Plaid, Firebase, In-App Purchase',
    keyFeatures: [
      'Plaid bank linking and connected-account tracking.',
      'Budgets, bills, transaction tracker, and spending insights.',
      'Neo AI natural-language queries over transactions.',
      'Freemium vs premium access via App Store and Play Billing.',
      'Biometric auth, push notifications, and sample-data mode.',
    ],
    roles: [
      'Implemented in-app purchase flows, including Android upgrade/downgrade proration and iOS StoreKit account tokens.',
      'Built in-app review prompting, analytics hooks, and first-time bank-connection tracking.',
      'Added profile/sample-data handling so demo users see clear warnings after silent profile sync.',
      'Improved premium, category refresh, and password-management UI across iOS and Android.',
    ],
    images: [
      'assets/images/neospend/neospend1.webp',
      'assets/images/neospend/neospend2.webp',
      'assets/images/neospend/neospend3.webp',
      'assets/images/neospend/neospend4.webp',
    ],
  },
{
    id: 'tradefaire',
    name: 'Tradefaire',
    company: "Tradefaire Technologies Ltd '25",
    cardCompany: "Tradefaire Technologies, '25",
    cardDescription: 'A Nigerian multi-vendor marketplace with escrow checkout, KYC, and seller tools.',
    colorClass: 'tradefaire',
    moreInfo:
      'Tradefaire is a Nigeria-focused multi-vendor social commerce marketplace. It extends a physical trade fair into a digital product with KYC-verified sellers, escrow until delivery, tracked logistics, wholesale-capable listings, and seller analytics. Built in Flutter with a Supabase backend, and live in beta on Google Play, the App Store, and the web at shop.tradefaire.app.',
    technology:
      'Flutter, Dart, Riverpod, go_router, Supabase, Firebase, Paystack, Dio, Clean Architecture',
    keyFeatures: [
      'Personalized discovery feed, search, and wholesale-aware listings.',
      'Escrow checkout with Paystack wallet funding and buyer protection.',
      'Seller KYC, catalog import, MOQ, and tiered wholesale pricing.',
      'Order logistics, disputes, refunds, and payouts.',
      'Product stories, communities, boards, and push notifications.',
    ],
    roles: [
      'Led a team of four building the Flutter marketplace: discovery, PDP, cart, checkout, wallet, and seller tools.',
      'Cut load times on the Tradefaire web app by 35%.',
      'Designed clean-architecture feature modules on Supabase Auth, PostgREST, Storage, and Edge Functions.',
      'Implemented escrow-backed orders, KYC verification, logistics, disputes, and Paystack wallet funding.',
      'Added catalog import from Bumpa, Instagram, WhatsApp, and Meta Catalog, plus seller analytics.',
      'Shipped the marketing site, product OG pages, and deep-link association files at tradefaire.app.',
    ],
    images: [
      'assets/images/tradefaire/tradefaire1.webp',
      'assets/images/tradefaire/tradefaire2.webp',
      'assets/images/tradefaire/tradefaire3.webp',
      'assets/images/tradefaire/tradefaire4.webp',
    ],
  },
{
    id: 'garm-island',
    name: 'Garm Island',
    company: "Dreacot Digital / Garm Island '25",
    cardCompany: "Dreacot Digital, '25",
    cardDescription: 'A fashion e-commerce app for browsing, checkout, wallets, and order tracking.',
    colorClass: 'garm',
    moreInfo:
      'Garm Island is the mobile storefront for the Garm Island fashion brand. Shoppers browse menswear, manage carts and boards, fund a wallet, and complete checkout with Paystack while orders route through Dreacot delivery.',
    technology:
      'Flutter, Dart, GetX, REST API, Dio, Paystack, Flutterwave, Flutter Secure Storage, SharedPreferences',
    keyFeatures: [
      'Catalog browsing by brand, category, new-in, and best-selling products.',
      'Guest shopping with cart merge after authentication.',
      'Paystack checkout, wallet funding, and coupon/gift-card support.',
      'Dreacot shipping quotes plus standard and pickup options.',
      'Order tracking, returns, favorites, and saved boards.',
    ],
    roles: [
      'Implemented guest cart persistence and cart merge across signup and login.',
      'Built Paystack checkout and wallet funding, including shipping-map auto-selection.',
      'Added stock-aware cart quantities, variant availability, and selective item checkout.',
      'Improved search/filter, home performance, and category browsing flows.',
      'Contributed to order, return, and saved-boards experiences against the Garm Island API.',
    ],
    images: [
      'assets/images/garmisland/garmisland1.webp',
      'assets/images/garmisland/garmisland2.webp',
      'assets/images/garmisland/garmisland3.webp',
      'assets/images/garmisland/garmisland4.webp',
    ],
  },
{
    id: 'platera',
    name: 'Platera',
    company: "OneFlare Technologies '25",
    cardCompany: "OneFlare Technologies, '25",
    cardDescription: 'A restaurant and in-store POS platform for table service, kitchen printing, inventory, staff, and online storefronts.',
    colorClass: 'platera',
    moreInfo:
      "Platera is OneFlare Technologies' restaurant and in-store POS platform, built in React and Flutter and live on the web across 12 venues. Floor staff take table and walk-in orders, print kitchen dockets and receipts, and stay in sync across terminals over Socket.IO, while operators manage inventory and staff across branches and launch an online storefront.",
    technology:
      'Flutter, Dart, Riverpod, go_router, Dio, Flutter Secure Storage, ScreenUtil, Clean Architecture',
    keyFeatures: [
      'In-store POS for table service and walk-in sales.',
      'Online storefront setup, launch, and order acceptance.',
      'Inventory, menu, purchases, suppliers, waste, and expense management.',
      'Multi-branch operations with staff roles, departments, and PIN login.',
      'Work-period tracking, reservations, loyalty, coupons, and reports.',
    ],
    roles: [
      'Architected a feature-first clean architecture client with 120+ use cases against the OneFlare REST API.',
      'Implemented table and single-sale POS checkout, auth session lifecycle, and JWT route guards.',
      'Implemented Bluetooth and network thermal printing with persistent printer mapping and job queues.',
      'Integrated Socket.IO sync for tables, carts, sales, and reservations across terminals.',
      'Built online storefront setup, launch, and accept/reject order flows for store.platera.com.',
      'Delivered multi-branch switching, RBAC staff onboarding, PIN login, and a shared design system.',
      'Added unit and integration coverage around the API client, auth, and feature remotes.',
    ],
    images: [
      'assets/images/platera/platera1.webp',
      'assets/images/platera/platera2.webp',
      'assets/images/platera/platera3.webp',
      'assets/images/platera/platera4.webp',
    ],
  },
{
    id: 'echo',
    name: 'Echo',
    company: "Echo '25",
    cardCompany: "Echo, '25",
    cardDescription: 'An AI translation app for voice, text, and SMS across major African languages.',
    colorClass: 'echo',
    timelineLead: 'Pre-release',
    timelineStatus: 'Built Nov 2025 – Jun 2026',
    moreInfo:
      'Echo is a pre-release AI translation app for real conversations across major African languages, including Swahili and Kinyarwanda. People pick two languages, hold to speak, and Echo translates their voice; text and SMS translation and a system-wide Android overlay bring translation into other apps.',
    technology:
      'Flutter, Dart, Kotlin, Riverpod, GetIt, go_router, Dio, Flutter Secure Storage, Local Auth',
    keyFeatures: [
      'Voice translation: hold to record, then get the translation back.',
      'Text and SMS translation between any two chosen languages.',
      'System-wide Android translation overlay that works over other apps.',
      'Language pairs including English, Swahili, and Kinyarwanda, with a swappable direction.',
      'Onboarding, identity verification, translation history, and favourites.',
    ],
    roles: [
      'Built voice, text, and SMS translation with a team of three.',
      'Built the system-wide Android translation overlay.',
      'Implemented language-pair selection and the hold-to-record voice translation flow.',
      'Built onboarding, authentication, and identity-verification flows on Riverpod, go_router, and Dio.',
    ],
    images: [
      'assets/images/echo/echo1.webp',
      'assets/images/echo/echo2.webp',
      'assets/images/echo/echo3.webp',
      'assets/images/echo/echo4.webp',
    ],
  },
{
    id: 'eventpadi',
    name: 'EventPadi',
    company: "Memscribe Technologies '24",
    cardCompany: "Memscribe Technologies, '24",
    cardDescription: 'An event platform for ticketing, RSVPs, QR check-in, and attendee operations.',
    colorClass: 'eventpadi',
    moreInfo:
      'EventPadi is a premium event management platform for organizers and attendees. It covers ticketing, RSVPs, QR check-in, vendors, and sponsors, with offline check-in and local payment gateways built for how events actually run in Africa.',
    technology:
      'Flutter, Dart, Firebase, REST API, Cloud Firestore, Notifications, GetX, Paystack, Flutterwave',
    keyFeatures: [
      'Event creation, listings, and attendee registration.',
      'Ticket sales with unique QR codes for check-in.',
      'Offline check-in for low-connectivity venues.',
      'Paystack and Flutterwave payment collection.',
      'Vendor, sponsor, and attendee management in one workspace.',
    ],
    roles: [
      'Designed and implemented event, RSVP, and attendee-facing UI in Flutter.',
      'Developed core ticketing and event-management flows with realtime backend updates.',
      'Integrated Firebase services and handled application state with GetX.',
      'Collaborated on notifications and event-discovery experiences for nearby and upcoming events.',
    ],
    images: [
      'assets/images/eventpadi/eventpadi1.webp',
      'assets/images/eventpadi/eventpadi2.webp',
      'assets/images/eventpadi/eventpadi3.webp',
      'assets/images/eventpadi/eventpadi4.webp',
    ],
  },
{
    id: 'memberpod',
    name: 'Memberpod',
    company: "Memscribe Technologies '23",
    cardCompany: "Memscribe Technologies, '23",
    cardDescription: 'A community membership platform for member management, attendance, events, and engagement.',
    colorClass: 'memberpod',
    moreInfo:
      "Memberpod is Memscribe's community membership platform. Organizations manage members, attendance, events, and roles, while members stay connected through chat, announcements, reminders, and follow-up workflows designed to improve retention.",
    technology: 'Flutter, Dart, Firebase, SharedPreferences, Cloud Firestore, GetX',
    keyFeatures: [
      'Member registration, roles, and community groups.',
      'Attendance tracking and follow-up workflows.',
      'Event calendar, reminders, and ticketed member events.',
      'Realtime chat and targeted announcements.',
      'Admin analytics for engagement and membership health.',
    ],
    roles: [
      'Implemented chat rooms, group management, and authentication for a community-first mobile experience.',
      'Built notification preferences with local persistence and contributed to attendance and follow-up workflows.',
      'Optimized concurrent-user performance through state management and API integration.',
      'Collaborated with backend and design to ship onboarding, event reminders, and reliable data flow.',
    ],
    images: [
      'assets/images/memberpod/memberpod1.webp',
      'assets/images/memberpod/memberpod2.webp',
      'assets/images/memberpod/memberpod3.webp',
      'assets/images/memberpod/memberpod4.webp',
    ],
  },
{
    id: 'autofixr',
    name: 'Autofixr',
    company: "Memscribe Technologies '24",
    cardCompany: "Memscribe Technologies, '24",
    cardDescription: 'An on-demand marketplace connecting car owners with vetted mechanics and workshops.',
    colorClass: 'autofixr',
    moreInfo:
      'Autofixr is an automotive services marketplace that connects car owners with certified mechanics and workshops. Drivers submit vehicle details, compare quotes, book service, and track repairs in real time, including roadside assistance when they are stranded.',
    technology: 'Flutter, Dart, Firebase, REST API',
    keyFeatures: [
      'Workshop discovery by location, specialty, and reviews.',
      'Multi-quote comparison and in-app booking.',
      'Real-time repair tracking and status updates.',
      'Roadside assistance and towing requests.',
      'End-to-end flow from vehicle details to pickup or drop-off.',
    ],
    roles: [
      'Implemented core booking and service-request flows for car owners and workshops.',
      'Integrated backend services for quotes, scheduling, and repair-status updates.',
      'Built the Flutter UI for workshop discovery, booking, and live repair tracking.',
      'Contributed to location-aware matching and notification-driven status updates.',
    ],
    images: [
      'assets/images/autofixr/autofixr1.webp',
      'assets/images/autofixr/autofixr2.webp',
      'assets/images/autofixr/autofixr3.webp',
      'assets/images/autofixr/autofixr4.webp',
    ],
  },
{
    id: 'dreacot',
    name: 'Dreacot Delivery',
    company: "Dreacot Digital Limited '25",
    cardCompany: "Dreacot Digital, '25",
    cardDescription: 'A last-mile delivery platform for courier bookings, meal ordering, live tracking, and rider dispatch.',
    colorClass: 'dreacot',
    moreInfo:
      'Dreacot Delivery is Dreacot Digital\'s last-mile platform. Customers send packages or order meals while riders accept and complete tasks with live location. The Flutter customer app covers courier booking, store ordering, group carts, maps, and Paystack payments.',
    technology:
      'Flutter, Dart, GetX, Dio, Google Maps, Geolocator, Pusher, Paystack, Firebase Messaging',
    keyFeatures: [
      'Courier booking with map pickup/dropoff, fare calculation, and scheduling.',
      'Meals and store ordering with cart, favorites, and promotions.',
      'Group carts with invite links and QR sharing.',
      'Live map tracking with polylines and nearby-rider visibility.',
      'Paystack wallet payments, PIN-protected orders, and rider task dispatch.',
    ],
    roles: [
      'Redesigned the delivery dashboard with address selection and service-type filters.',
      'Built meals search/navigation, restaurant module crash fixes, and JSON parsing corrections.',
      'Optimized scroll listeners to cut unnecessary repaints on the meals experience.',
      'Fixed sign-in failures and Android map/config issues across courier flows.',
    ],
    images: [
      'assets/images/dreacot/dreacot1.webp',
      'assets/images/dreacot/dreacot2.webp',
      'assets/images/dreacot/dreacot3.webp',
      'assets/images/dreacot/dreacot4.webp',
    ],
  },
{
    id: 'singleeye',
    name: 'Singleeye',
    company: "SingleEye Technologies '25",
    cardCompany: "SingleEye Technologies, '25",
    cardDescription: 'An accountability app that reports device activity to trusted partners through privacy-aware monitoring.',
    colorClass: 'singleeye',
    moreInfo:
      'SingleEye helps people stay accountable online. Seekers invite trusted partners who receive reports of websites, app usage, and flagged activity. The Flutter app sits on top of Android accessibility capture, local caching, and background classification/sync.',
    technology:
      'Flutter, Dart, Riverpod, GetIt, go_router, Dio, sqflite, WorkManager, TensorFlow Lite, Firebase',
    keyFeatures: [
      'Seeker, partner, and organization-admin roles.',
      'Device activity capture with local cache and background sync.',
      'Partner invites, pending partners, and accountability reports.',
      'App monitoring settings, search-query monitoring, and exclusions.',
      'Billing, referrals, notifications, and organization member management.',
    ],
    roles: [
      'Built home report widgets including line-chart activity summaries and stat cards.',
      'Implemented local activity caching and refined activity-feature loading through use cases.',
      'Integrated the installed-apps plugin path and improved activity-detail presentation.',
      'Added email/phone support entry points and first-time home experience fixes.',
    ],
    images: [
      'assets/images/singleeye/singleeye1.webp',
      'assets/images/singleeye/singleeye2.webp',
      'assets/images/singleeye/singleeye3.webp',
      'assets/images/singleeye/singleeye4.webp',
    ],
  },
{
    id: 'proxie',
    name: 'Proxie',
    company: "Proxie '25",
    cardCompany: "Proxie, '25",
    cardDescription: 'A two-sided local services marketplace for hiring help and onboarding verified gig seekers.',
    colorClass: 'proxie',
    moreInfo:
      'Proxie is a two-sided local services marketplace. Clients hire help for home and personal tasks, while gig seekers complete identity verification and choose service categories before they can take work. Core auth and onboarding are implemented; jobs, chat, and wallet are still early.',
    technology:
      'Flutter, Dart, Riverpod, GetIt, go_router, Dio, Flutter Secure Storage, Image Picker',
    keyFeatures: [
      'Separate client and gig-seeker signup and onboarding.',
      'Identity verification with document capture and intro video.',
      'Service categories such as electrical, cleaning, plumbing, moving, and tech help.',
      'Home discovery with category browsing and scheduling entry points.',
      'Early jobs, chat, and wallet surfaces for the two-sided marketplace.',
    ],
    roles: [
      'Implemented dual-role authentication for clients and gig seekers, including OTP and session refresh.',
      'Built multi-step gig-seeker onboarding with ID upload, profile photo, intro video, and service categories.',
      'Wired client profile setup and a US-state location datasource into the onboarding flow.',
      'Laid out home, jobs, chat, and wallet shells on a Riverpod / go_router / Dio architecture.',
    ],
    images: [
      'assets/images/proxie/proxie1.webp',
      'assets/images/proxie/proxie2.webp',
      'assets/images/proxie/proxie3.webp',
      'assets/images/proxie/proxie4.webp',
    ],
  },
{
    id: 'fplaces',
    name: 'Fplaces',
    company: "fplaces, Canada '26",
    cardCompany: "fplaces, '26",
    cardDescription: 'An indoor wayfinding PWA with 3D maps, turn-by-turn routing, and optional AR guidance.',
    colorClass: 'fplaces',
    moreInfo:
      'Fplaces is an indoor navigation PWA for mapped venues. Guests search points of interest, route across floors on Mappedin 3D maps, and optionally continue in AR. Map tokens come from the backend, and the AR module is deployed separately for camera-based guidance.',
    technology: 'TypeScript, Vite, Mappedin JS, PWA, 8th Wall, Three.js, Netlify',
    keyFeatures: [
      '3D indoor maps with multi-floor navigation and POI search.',
      'Turn-by-turn routing with animated paths and step-by-step legs.',
      'Optional AR guidance with compass fallback when SLAM is unavailable.',
      'Guest trial access and signed-in sessions with backend-issued Mappedin tokens.',
      'Forum, notifications, and indoor position-provider hooks (GPS, BLE, Indoor Atlas).',
    ],
    roles: [
      'Built the Mappedin JS map shell: floors, POIs, search, and animated multi-leg routing.',
      'Implemented backend-issued map tokens so API keys never ship in the PWA.',
      'Designed the AR route bridge with 8th Wall / compass fallback navigation.',
      'Added guest access via fingerprinting, Google Sign-In, and Netlify deploy/API proxying.',
    ],
    images: [
      'assets/images/fplaces/fplaces1.webp',
      'assets/images/fplaces/fplaces2.webp',
      'assets/images/fplaces/fplaces3.webp',
      'assets/images/fplaces/fplaces4.webp',
    ],
  },
{
    id: 'imovies',
    name: 'iMovies',
    company: "Thinkers Tech '24 (Personal Project)",
    cardCompany: "Thinkers Tech, '24",
    cardDescription: 'A sleek movie discovery and streaming companion app.',
    colorClass: 'imovies',
    moreInfo:
      'iMovies is a personal movie discovery companion that lets users explore trending, upcoming, and top-rated titles through TMDb, with search, watchlists, and a motion-focused Flutter UI.',
    technology:
      'Flutter, Dart, TMDb API, REST API, Provider, CachedNetworkImage, Flutter Animations',
    keyFeatures: [
      'Browse movies by genre, popularity, and release date.',
      'Detail pages with trailers, cast, ratings, and overviews.',
      'Instant search with cached imagery.',
      'Personal watchlist bookmarks.',
      'Dark mode and custom page transitions.',
    ],
    roles: [
      'Built the Flutter frontend for browsing, search, and movie detail experiences.',
      'Integrated the TMDb REST API for trending, upcoming, and top-rated catalogs.',
      'Managed state with Provider and optimized image caching and API handling.',
      'Focused on motion, dark mode, and watchlist persistence for a smooth browse loop.',
    ],
    images: [
      'assets/images/imovies/1.webp',
      'assets/images/imovies/2.webp',
      'assets/images/imovies/3.webp',
      'assets/images/imovies/4.webp',
    ],
  },

];
