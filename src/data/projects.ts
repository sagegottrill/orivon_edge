/**
 * The studio's projects.
 *
 * Every line here comes from the project's own live site (title, description,
 * headline copy) or from the owner's LinkedIn profile. Nothing is invented:
 * if a site does not say it, it is not written here.
 *
 * `url` is present only where the live site answered 200 on 29 Nov 2026.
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
  },
  {
    slug: "sav-women",
    name: "SAV Women",
    client: "The Sav Women Foundation",
    sector: "Non-profit",
    year: "2025 —",
    tagline: "Programmes, mentorship and community for women in Borno State.",
    summary:
      "The foundation's public home: building confidence, leadership and community for the next generation of women through programmes, mentorship and transformative experiences.",
    built: [
      "Programme and mentorship pages, written for the women who apply.",
      "Programme monitoring that tracks impact across 200+ beneficiaries.",
      "Data collection and reporting built for donor reporting, not just a website.",
    ],
    stack: ["Web", "KoboToolbox", "Power BI"],
    url: "https://thesavwomen.com.ng",
    urlLabel: "Visit the foundation",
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
    name: "Connecta",
    client: "She Leads Africa",
    sector: "Education",
    year: "2026",
    tagline: "The enterprise LMS and mentorship platform behind a public launch.",
    summary:
      "Connecta is the learning and mentorship platform She Leads Africa launched on: core architecture, database design, integrations and the security that a public launch needs.",
    built: [
      "Core architecture: infrastructure decisions, database design and API integrations.",
      "Security across the LMS — vulnerability assessment, TLS, encryption, secure authentication.",
      "Platform stability through a high-traffic public launch and growth phase.",
    ],
    stack: ["Architecture", "PostgreSQL", "Security"],
  },
];

export const findProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
