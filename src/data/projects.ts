/**
 * The studio's projects.
 *
 * Every line here comes from the project's own live site (title, description,
 * headline copy) or from the owner's LinkedIn profile. Nothing is invented:
 * if a site does not say it, it is not written here.
 *
 * `url` is present only where the live site answered 200 on 26 Dec 2026.
 * Naming: the product is Ndepụta — U+1EE5 (ụ), not a plain "u".
 */

export type Project = {
  slug: string;
  name: string;
  client?: string;
  sector: string;
  year: string;
  tagline: string;
  summary: string;
  built: string[];
  stack: string[];
  url?: string;
  urlLabel?: string;
  /** Who it is actually for, in one line. Not "users" — the person and the situation. */
  audience?: string;
  /** Screenshot of the running product, in `public/projects/`. Only where it was captured. */
  screenshot?: string;
  /** Direct download for a desktop build, rendered as a download button. */
  download?: {
    url: string;
    label: string;
    meta?: string;
  };
  /**
   * Store listings, present only where the listing itself answered 200.
   * A package id from a build file is not a listing — it has to resolve.
   */
  store?: {
    play?: string;
    apple?: string;
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "space-analyzer",
    name: "Space Analyzer",
    sector: "Desktop software",
    year: "2026",
    tagline: "See where your disk space went, and know what is safe to remove.",
    summary:
      "Space Analyzer is a local Windows desktop app from ORIVON EDGE. It scans the drive, shows the biggest folders and files, and labels each cleanup item in plain words: safe to remove, check first, use its own tool, or do not delete by hand. Scan data stays on the PC. Optional usage events and crash reports are off by default, and neither sends file names or folder paths.",
    built: [
      "A full-drive scan with a folder map, large-file list, duplicate finder and cleanup groups.",
      "Plain-language file guidance, with manual delete blocked for files Windows owns.",
      "A holding folder for undo, typed confirmation for permanent delete, and protected folders.",
      "A Windows build that checks for updates on start and never installs them by itself.",
    ],
    stack: ["Rust", "Windows", "Local web dashboard"],
    download: {
      url: "/downloads/Space-Analyzer-1.0.1.exe",
      label: "Download for Windows",
      meta: "Space-Analyzer-1.0.1.exe · 3.6 MB · Windows",
    },
    audience:
      "A Windows user whose drive is filling up and who wants to know what each large file is before removing it.",
    screenshot: "/projects/space-analyzer.png",
  },
  {
    slug: "ndeputa",
    name: "Ndepụta",
    client: "Sprovesti Limited",
    sector: "Retail software",
    year: "2026",
    tagline: "Shop inventory, sales and credit tracking for Nigerian retailers.",
    summary:
      "Ndepụta records stock, sales, customer credit (debtors), suppliers and daily reports in one app, on web and Android. It is built for shops whose network is unreliable — the work continues when the connection does not.",
    built: [
      "Stock, sales, invoicing and debtor follow-up in a single app.",
      "Supplier records and daily reports alongside the till.",
      "Web and Android from the same product, working through a poor connection.",
      "Free to start, so a shop can try it before paying for it.",
    ],
    stack: ["Web", "Android", "Offline-first"],
    url: "https://www.ndeputa.com",
    urlLabel: "Visit ndeputa.com",
    audience:
      "A shop owner or branch manager running stock, sales and customer credit across one or more shops — often on a connection that drops mid-transaction.",
    screenshot: "/projects/ndeputa.png",
  },
  {
    slug: "swetbox",
    name: "Swetbox",
    sector: "Food & bookings",
    year: "2026",
    tagline: "Home food from Kano kitchens, booked ahead and collected when it is ready.",
    summary:
      "Swetbox lets a customer reserve a box from a home kitchen in Kano and pick it up when it is ready — home cooking, ordered ahead rather than browsed on arrival.",
    built: [
      "A reservation flow for boxes from home kitchens in Kano.",
      "Collection-based fulfilment: the customer picks up when the kitchen says it is ready.",
    ],
    stack: ["Web", "Bookings"],
    url: "https://swetbox.com.ng",
    urlLabel: "Visit swetbox.com.ng",
    screenshot: "/projects/swetbox.png",
  },
  {
    slug: "oapartments",
    name: "The O’ Apartments",
    sector: "Hospitality",
    year: "2026",
    tagline: "Short-stay luxury apartments in Ilaro, Ogun State.",
    summary:
      "A booking site for fully furnished, private ensuite apartments in Ilaro — hotel-grade space with the privacy of a home, aimed at travellers, professionals and local guests.",
    built: [
      "Rates and a booking path, including a signed-in guest area.",
      "Apartment and amenity pages, a gallery, an FAQ and a blog.",
      "Local search groundwork: the site is written to be found for short stays in Ilaro.",
    ],
    stack: ["Web", "Bookings", "SEO"],
    url: "https://oapartment.com",
    urlLabel: "Visit oapartment.com",
    screenshot: "/projects/oapartments.png",
  },
  {
    slug: "kiuth-hr",
    name: "KIUTH HR & Payroll",
    client: "Kashim Ibrahim University Teaching Hospital",
    sector: "Public health",
    year: "2026",
    tagline: "Recruitment, HR and payroll for a teaching hospital.",
    summary:
      "The hospital's recruitment and HR system, built to take a public-sector intake without falling over: applications, shortlisting and staff records in one place.",
    built: [
      "High-concurrency intake, load-managed for 5,000+ concurrent applicants with zero packet loss.",
      "A public applicant flow and the internal HR tooling behind it in one system.",
      "Identity and access control for staff and applicants.",
    ],
    stack: ["React", "Node.js", "PostgreSQL"],
    url: "https://hr.kiuth.edu.ng",
    urlLabel: "Open the portal",
    screenshot: "/projects/kiuth-hr.png",
  },
  {
    slug: "nse-conference",
    name: "My Conference Companion",
    client: "NSE Conference 2026",
    sector: "Events",
    year: "2026",
    tagline: "The delegate app for NSE Conference 2026.",
    summary:
      "Schedule, speakers, venue map, networking and live directions for the conference — everything a delegate needs on the day, on a phone, on conference wifi.",
    built: [
      "The full schedule and speaker line-up per delegate.",
      "Venue map with live directions between sessions.",
      "Role-coded sign-in and networking across attendees.",
    ],
    stack: ["TanStack Start", "Supabase", "Maps"],
    url: "https://myconferencecompanion.com.ng",
    urlLabel: "Open the app",
    screenshot: "/projects/nse-conference.png",
    audience:
      "A delegate at NSE Conference 2026, on conference wifi, deciding which session to walk to next.",
    store: {
      play: "https://play.google.com/store/apps/details?id=com.orivonedge.conferencecompanion",
    },
  },
  {
    slug: "visapaper",
    name: "VisaPaper",
    sector: "Travel",
    year: "Since 2012",
    tagline: "Visa applications for 70+ destinations, checked by an officer and tracked live.",
    summary:
      "VisaPaper files visa applications from Nigeria for more than 70 destinations: documents checked by an officer, the submission tracked live, and WhatsApp support throughout. It also arranges travel insurance and logistics.",
    built: [
      "Officer-checked document preparation against each mission's current requirements.",
      "Live submission tracking, so the applicant can see where the file is.",
      "WhatsApp support for the whole application, plus insurance and airport logistics.",
    ],
    stack: ["Web", "Mobile", "Payments"],
    url: "https://visapaper.com",
    urlLabel: "Visit visapaper.com",
    audience:
      "A Nigerian traveller filing a visa for one of 70+ destinations, who needs to know what the mission requires and where their file has reached.",
    screenshot: "/projects/visapaper.png",
  },
  {
    slug: "nasholi",
    name: "Nasholi",
    sector: "Agri-biotech",
    year: "2025 —",
    tagline: "Virus-indexed tissue culture plantlets for Nigerian growers.",
    summary:
      "Nasholi supplies certified disease-free, virus-indexed tissue culture plantlets — banana, aloe vera and strawberry — to Nigerian farmers, for higher yields from cleaner stock.",
    built: [
      "A catalogue of certified plantlet varieties, with the growing case for each.",
      "A site built to explain tissue culture to a farmer who has never bought it.",
    ],
    stack: ["Web", "Content"],
    url: "https://nasholi.com",
    urlLabel: "Visit nasholi.com",
    screenshot: "/projects/nasholi.png",
  },
  {
    slug: "sav-women",
    name: "SAV Women",
    client: "The SAV Women Foundation",
    sector: "Non-profit",
    year: "2025 —",
    tagline: "Every woman heard. Every girl equipped to lead.",
    summary:
      "The SAV Women Foundation works for a world where every woman and girl is heard, equipped and free to lead. Learning, voice and economic dignity, built with communities.",
    built: [
      "Programme and mentorship pages, written for the women who apply.",
      "Programme monitoring that tracks impact across 200+ beneficiaries.",
      "Data collection and reporting built for donor reporting, not just a website.",
    ],
    stack: ["Web", "KoboToolbox", "Power BI"],
    url: "https://thesavwomenfoundation.org",
    urlLabel: "Visit the foundation",
    screenshot: "/projects/sav-women.png",
  },
  {
    slug: "impairment-studio",
    name: "Impairment Studio",
    client: "Tiarella Africa",
    sector: "Finance",
    year: "2026",
    tagline: "An IFRS 9 impairment workspace, shipped as its own web app.",
    summary:
      "A standalone workspace for IFRS 9 impairment work at Tiarella Africa — a specialist finance tool kept separate from the public site.",
    built: [
      "A dedicated application for IFRS 9 impairment modelling.",
      "Deployed and versioned on its own, apart from the company's marketing site.",
    ],
    stack: ["Web app", "Finance"],
    url: "https://tiarella-ifrs9.vercel.app",
    urlLabel: "Open the studio",
    screenshot: "/projects/impairment-studio.png",
  },
  {
    slug: "dragons-lair",
    name: "Dragon’s Lair",
    sector: "Internal tooling",
    year: "2026",
    tagline: "The studio's vault of vetted repositories, tools and UI kits.",
    summary:
      "A private, curated vault: 1,365 resources, 67 of them hand-vetted and packed, with a browser, a local console and a scout that keeps it fed. It is where the design and build methods used on this site live.",
    built: [
      "1,365 catalogued resources, tied to a two-tier rule: packed means vetted, scouted means untested.",
      "A local console that reads the catalogue live, plus search, filters and detail views.",
      "An automated scout that finds new resources and queues them for evaluation.",
    ],
    stack: ["React", "Node.js", "Automation"],
    url: "https://dragons-lair-beta.vercel.app",
    urlLabel: "Open the vault",
    screenshot: "/projects/dragons-lair.png",
  },
  {
    slug: "summit-mobile",
    name: "Summit Mobile",
    client: "Summit Bank",
    sector: "Banking",
    year: "2026",
    tagline: "The consumer banking app: onboarding, wealth tracking and transfers.",
    summary:
      "Frontend and integration architecture for Summit Bank's consumer app — production API endpoints for onboarding, real-time wealth management and money movement, with institutional session handling.",
    built: [
      "Onboarding, wealth tracking and transfers wired to live banking endpoints.",
      "State management and session security held to institutional banking standards.",
      "Zero-latency money movement as the design constraint, not an afterthought.",
    ],
    stack: ["React", "TypeScript", "Banking APIs"],
  },
  {
    slug: "connecta",
    name: "SLA ConnectHer",
    client: "She Leads Africa",
    sector: "Education",
    year: "2026",
    tagline:
      "Practical courses, cohort programs and career pathways for ambitious African women.",
    summary:
      "SLA ConnectHer is She Leads Africa's learning platform: practical courses, cohort programs and career pathways for African women. Learn online, earn certificates, get hired.",
    built: [
      "Core architecture: infrastructure decisions, database design and API integrations.",
      "Security across the LMS — vulnerability assessment, TLS, encryption, secure authentication.",
      "Platform stability through a high-traffic public launch and growth phase.",
    ],
    stack: ["Architecture", "PostgreSQL", "Security"],
    url: "https://connecther.sheleadsafrica.org",
    urlLabel: "Visit connecther.sheleadsafrica.org",
    screenshot: "/projects/connecta.png",
    audience:
      "An African woman choosing a course, a cohort program or a career pathway to move her career forward.",
  },
  {
    slug: "dima",
    name: "DIMA",
    client: "DIMA Digital Technologies Limited",
    sector: "Fintech",
    year: "2026",
    tagline: "One chat thread for Africa.",
    summary:
      "DIMA is a conversational app that turns everyday chats into auditable transactions for merchants, institutions, and individuals across Africa.",
    built: [
      "Chats, Circles, Calls and Glimpse in one app.",
      "A payment on DIMA feels like sending a message.",
      "Phased rollout: Connect (Oct 2026), Wallet with 2G USSD fallback (Apr 2027), Commerce (Oct 2027).",
      "Android app on Google Play.",
    ],
    stack: ["Web", "Android", "Payments"],
    url: "https://dima.africa",
    urlLabel: "Visit dima.africa",
    screenshot: "/projects/dima.png",
    audience:
      "A merchant, institution or individual in Africa who wants an everyday chat to become an auditable transaction.",
    store: {
      play: "https://play.google.com/store/apps/details?id=africa.dima.app",
    },
  },
  {
    slug: "carcelerate",
    name: "CarCelerate",
    client: "Sprovesti Limited",
    sector: "Automotive",
    year: "2026",
    tagline: "Know the car before it costs you.",
    summary:
      "Check any VIN for factory spec, recalls, complaints, auction history and photos. Review a car by make, model and year. Ask the diagnosis assistant what is wrong. Free on the web.",
    built: [
      "VIN check: factory spec, recalls, complaints, auction history and photos.",
      "Car review by make, model and year, with photos and the US safety record.",
      "Landed cost in Nigeria: duty, levies, VAT and clearing.",
      "Diagnosis assistant: ranked causes and quick checks.",
    ],
    stack: ["Web", "AI", "Vehicle data"],
    url: "https://getcarcelerate.com",
    urlLabel: "Visit getcarcelerate.com",
    screenshot: "/projects/carcelerate.png",
    audience:
      "A buyer or owner checking a car before it costs them — its history, its landed cost, or what is wrong with it.",
  },
  {
    slug: "fleetopsx",
    name: "FleetOpsX",
    sector: "Logistics",
    year: "2026",
    tagline: "Next-gen fleet management for growing enterprises.",
    summary:
      "Enterprise transport management for fleet, dispatch, fuel, engineering, accounts and gate security. Fleet operations software that keeps trucks moving — from transport requests and dispatch to live tracking and secure records.",
    built: [
      "Transport requests and dispatch in one workspace.",
      "Live tracking for trucks, and secure delivery records.",
      "Modules for fleet, dispatch, fuel, engineering, accounts and gate security.",
      "An access portal for workspace sign-in and platform admin.",
    ],
    stack: ["Web", "Logistics", "Operations"],
    url: "https://fleetopsx.com",
    urlLabel: "Visit fleetopsx.com",
    screenshot: "/projects/fleetopsx.png",
  },
  {
    slug: "kiuth-website",
    name: "KIUTH Website",
    client: "Kashim Ibrahim University Teaching Hospital",
    sector: "Public health",
    year: "2026",
    tagline:
      "Specialist care, emergency access, and clinical training for patients across Borno State and Northeast Nigeria.",
    summary:
      "The hospital's public website: specialist hospital services, emergency care, clinical training, and public health support for Borno State and Northeast Nigeria.",
    built: [
      "A department directory and a Find a Department search.",
      "Appointment booking with a My Booking page.",
      "Hospital updates and news, plus About and Contact pages.",
      "A link to the Staff Portal (KIUTH HR).",
    ],
    stack: ["React", "TanStack Start", "Web"],
    url: "https://kiuth.edu.ng",
    urlLabel: "Visit kiuth.edu.ng",
    screenshot: "/projects/kiuth-website.png",
    audience:
      "A patient or family member looking for a department, an appointment or hospital news in Borno State.",
  },
  {
    slug: "sos-afrika",
    name: "SOS Afrika",
    client: "African Citizens Development Foundation",
    sector: "Emergency response",
    year: "2026",
    tagline: "One button. The people nearest you, on their way.",
    summary:
      "One press tells the people who love you that you need them, and where you are, wherever in the world they happen to be. An ACDF project, built by the African Citizens Development Foundation.",
    built: [
      "Four ways to raise it: hold, power three times, shake, or say the word.",
      "The people in your circle answer from one button, with no app to install.",
      "Choose a reach of up to 5 km when you press.",
      "Network code *347*88# for any handset, with no Android phone, data or install needed.",
      "One Android file, 57 MB, no store account needed.",
    ],
    stack: ["Flutter", "Node.js", "PostgreSQL"],
    url: "https://projectshieldafrica.acdfglobal.org",
    urlLabel: "Visit the live platform",
    screenshot: "/projects/sos-afrika.png",
    audience:
      "A person who cannot speak when they need help, and the people in their circle who answer.",
  },
];

export const findProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
