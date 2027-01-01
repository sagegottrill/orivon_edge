/**
 * SEO source of truth for the site.
 *
 * One route list feeds the in-app head updates (src/components/RouteMeta.tsx)
 * and the build-time static pages (scripts/prerender.mjs). A route is added
 * here once; nothing else needs a hand-written meta tag.
 *
 * Keep this file free of React and DOM code — the prerender script bundles it
 * for Node.
 */
import { COMPANY } from "./lib/company";
import { PROJECTS, type Project } from "./data/projects";
import { PRODUCTS } from "./data/products";
import { POSTS, findPost, type Post } from "./data/posts";

export const SITE = "https://www.orivonedge.com";
/** Bump when page copy or the project list changes, so sitemap lastmod moves. */
export const CONTENT_UPDATED = "2027-01-01";

/** The studio's own public profiles. */
export const SOCIAL_PROFILES = [
  "https://github.com/orivon-edge",
  "https://www.instagram.com/orivonedge",
  "https://www.linkedin.com/company/orivonedge",
];
export const OG_IMAGE = `${SITE}/og.jpg`;

const ORG_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;

const ORG_DESCRIPTION =
  "Orivon Edge Ltd is a venture studio and technology company in Maiduguri, Nigeria. It builds software for organisations, government and startups, runs technology training, and incubates new ventures.";

const HOME_TITLE =
  "Orivon Edge — Software development, training and incubation in Nigeria";
const HOME_DESCRIPTION =
  "Orivon Edge Ltd builds software for organisations, government and startups in Nigeria. Technology training, incubation and digital consulting, from Maiduguri.";

type ChangeFreq = "weekly" | "monthly" | "yearly";

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  changefreq: ChangeFreq;
  priority: string;
  ogType: "website" | "article";
  pageType: string;
  heading: string;
  jsonLd: Record<string, unknown>;
};

const page = (path: string) => (path === "/" ? `${SITE}/` : `${SITE}${path}`);

const organizationNode = () => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: COMPANY.legalName,
  alternateName: COMPANY.displayName,
  url: `${SITE}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE}/logo-512.png`,
    width: 512,
    height: 512,
  },
  image: OG_IMAGE,
  description: ORG_DESCRIPTION,
  foundingDate: "2025-12-29",
  identifier: "RC 9135897",
  sameAs: SOCIAL_PROFILES,
  email: COMPANY.email,
  telephone: COMPANY.phoneHref,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 3 Crescent, Shehu Sanda Kyarimi, Old GRA",
    addressLocality: "Maiduguri",
    addressRegion: "Borno",
    addressCountry: "NG",
  },
  areaServed: { "@type": "Country", name: "Nigeria" },
  knowsAbout: [
    "Software development",
    "Technology training",
    "Startup incubation",
    "Digital consulting",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Orivon Edge services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom software development",
          description:
            "Web, mobile and internal software built for organisations, government and startups.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Technology training",
          description:
            "Hands-on training in AI, cloud computing, data science and cybersecurity.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Startup incubation",
          description: "Incubation, mentorship and venture support for founders.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital consulting",
          description:
            "Planning and delivery support for digital projects and institutions.",
        },
      },
    ],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: COMPANY.email,
    telephone: COMPANY.phoneHref,
    areaServed: "NG",
    availableLanguage: "en",
  },
});

const websiteNode = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: COMPANY.displayName,
  alternateName: COMPANY.legalName,
  description: ORG_DESCRIPTION,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-NG",
});

const breadcrumbNode = (path: string, label: string) => {
  const trail: Array<{ name: string; item: string }> =
    path === "/"
      ? [{ name: "Home", item: `${SITE}/` }]
      : path.startsWith("/products/")
        ? [
            { name: "Home", item: `${SITE}/` },
            { name: "Products", item: `${SITE}/products` },
            { name: label, item: page(path) },
          ]
        : path.startsWith("/projects/")
          ? [
              { name: "Home", item: `${SITE}/` },
              { name: "Projects", item: `${SITE}/projects` },
              { name: label, item: page(path) },
            ]
          : path.startsWith("/blog/")
          ? [
              { name: "Home", item: `${SITE}/` },
              { name: "Writing", item: `${SITE}/blog` },
              { name: label, item: page(path) },
            ]
          : [
            { name: "Home", item: `${SITE}/` },
            { name: label, item: page(path) },
          ];

  return {
    "@type": "BreadcrumbList",
    "@id": `${page(path)}#breadcrumb`,
    itemListElement: trail.map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
};

const projectDescription = (project: Project) => {
  const client = project.client ? ` Built for ${project.client}.` : "";
  return `${project.tagline}${client} Case study by Orivon Edge, Maiduguri, Nigeria.`;
};

const projectRoute = (project: Project): SeoRoute => {
  const path = `/projects/${project.slug}`;
  const url = page(path);
  const title = `${project.name} case study — ${project.sector} | Orivon Edge`;
  const description = projectDescription(project);

  const caseStudy = {
    "@type": "CreativeWork",
    "@id": `${url}#casestudy`,
    name: project.name,
    headline: project.tagline,
    description: project.summary,
    genre: project.sector,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    url: project.url ?? url,
    ...(project.client
      ? { sourceOrganization: { "@type": "Organization", name: project.client } }
      : {}),
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": `${url}#casestudy` },
    inLanguage: "en-NG",
  };

  return {
    path,
    title,
    description,
    changefreq: "monthly",
    priority: "0.7",
    ogType: "article",
    pageType: "WebPage",
    heading: `${project.name} — ${project.tagline}`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode(),
        websiteNode(),
        webPage,
        caseStudy,
        breadcrumbNode(path, project.name),
      ],
    },
  };
};

const productRoute = (product: Project): SeoRoute => {
  const path = `/products/${product.slug}`;
  const url = page(path);
  const title = `${product.name} — ${product.tagline} | Orivon Edge`;
  const description = product.summary;

  const productNode = {
    "@type": "CreativeWork",
    "@id": `${url}#product`,
    name: product.name,
    headline: product.tagline,
    description: product.summary,
    genre: product.sector,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    url: product.url ?? url,
    ...(product.download ? { downloadUrl: `${SITE}${product.download.url}` } : {}),
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": `${url}#product` },
    inLanguage: "en-NG",
  };

  return {
    path,
    title,
    description,
    changefreq: "monthly",
    priority: "0.8",
    ogType: "article",
    pageType: "WebPage",
    heading: `${product.name} — ${product.tagline}`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode(),
        websiteNode(),
        webPage,
        productNode,
        breadcrumbNode(path, product.name),
      ],
    },
  };
};

const productsListRoute: SeoRoute = (() => {
  const path = "/products";
  const url = page(path);
  const title = "Products — software built and run by Orivon Edge";
  const description =
    "Software built and run by Orivon Edge, including TeraSift: a local Windows app that shows where disk space went and what is safe to remove.";

  const itemList = {
    "@type": "ItemList",
    "@id": `${url}#products`,
    name: "Orivon Edge products",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: product.name,
      description: product.tagline,
      url: `${SITE}/products/${product.slug}`,
    })),
  };

  const webPage = {
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: itemList,
    inLanguage: "en-NG",
  };

  return {
    path,
    title,
    description,
    changefreq: "monthly",
    priority: "0.9",
    ogType: "website",
    pageType: "CollectionPage",
    heading: "Products built and run by Orivon Edge",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode(),
        websiteNode(),
        webPage,
        breadcrumbNode(path, "Products"),
      ],
    },
  };
})();

const projectsListRoute: SeoRoute = (() => {
  const path = "/projects";
  const url = page(path);
  const title = "Projects — software built for organisations in Nigeria | Orivon Edge";
  const description =
    "Case studies of platforms, products and internal tools built by Orivon Edge: Ndepụta, VisaPaper, KIUTH HR, The O' Apartments and more.";

  const itemList = {
    "@type": "ItemList",
    "@id": `${url}#projects`,
    name: "Orivon Edge projects",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: project.name,
      description: project.tagline,
      url: `${SITE}/projects/${project.slug}`,
    })),
  };

  const webPage = {
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: itemList,
    inLanguage: "en-NG",
  };

  return {
    path,
    title,
    description,
    changefreq: "monthly",
    priority: "0.9",
    ogType: "website",
    pageType: "CollectionPage",
    heading: `${PROJECTS.length} projects, all in production`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode(),
        websiteNode(),
        webPage,
        breadcrumbNode(path, "Projects"),
      ],
    },
  };
})();

const blogListRoute: SeoRoute = (() => {
  const path = "/blog";
  const url = page(path);
  const title = "Writing — build notes from Orivon Edge products | Orivon Edge";
  const description =
    "Short build notes from Orivon Edge products: what they check, how they work and why they are built that way.";

  const itemList = {
    "@type": "ItemList",
    "@id": `${url}#posts`,
    name: "Orivon Edge writing",
    numberOfItems: POSTS.length,
    itemListElement: POSTS.map((post, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: post.title,
      description: post.description,
      url: `${SITE}/blog/${post.slug}`,
    })),
  };

  const webPage = {
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: itemList,
    inLanguage: "en-NG",
  };

  return {
    path,
    title,
    description,
    changefreq: "monthly",
    priority: "0.7",
    ogType: "website",
    pageType: "CollectionPage",
    heading: "Build notes from real products",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode(),
        websiteNode(),
        webPage,
        breadcrumbNode(path, "Writing"),
      ],
    },
  };
})();

const postRoute = (post: Post): SeoRoute => {
  const path = `/blog/${post.slug}`;
  const url = page(path);
  const title = `${post.title} | Orivon Edge`;

  const article = {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    image: OG_IMAGE,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-NG",
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description: post.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": `${url}#article` },
    inLanguage: "en-NG",
  };

  return {
    path,
    title,
    description: post.description,
    changefreq: "monthly",
    priority: "0.7",
    ogType: "article",
    pageType: "WebPage",
    heading: post.title,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode(),
        websiteNode(),
        webPage,
        article,
        breadcrumbNode(path, post.title),
      ],
    },
  };
};

type StaticDef = {
  path: string;
  label: string;
  title: string;
  description: string;
  heading: string;
  changefreq: ChangeFreq;
  priority: string;
  pageType: string;
  breadcrumb?: boolean;
};

const STATIC_DEFS: StaticDef[] = [
  {
    path: "/",
    label: "Home",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    heading: "Orivon Edge — software development, training and incubation in Nigeria",
    changefreq: "monthly",
    priority: "1.0",
    pageType: "WebPage",
    breadcrumb: false,
  },
  {
    path: "/projects/tera-sift/feedback",
    label: "TeraSift feedback",
    title: "TeraSift feedback and launch updates | Orivon Edge",
    description:
      "Report a problem, ask for a feature, or get TeraSift build notes from ORIVON EDGE. No file names or folder paths needed.",
    heading: "TeraSift feedback and launch updates",
    changefreq: "weekly",
    priority: "0.5",
    pageType: "WebPage",
  },
  {
    path: "/core-skills-track",
    label: "Core Skills Track",
    title: "Core Skills Track — AI, cloud, data and cybersecurity training | Orivon Edge",
    description:
      "Hands-on technology training in AI, cloud computing, data science and cybersecurity, with real project work, from Orivon Edge in Maiduguri, Nigeria.",
    heading: "Core Skills Track — technology training in Maiduguri",
    changefreq: "monthly",
    priority: "0.9",
    pageType: "WebPage",
  },
  {
    path: "/corporate-track",
    label: "Corporate Track",
    title: "Corporate Track — professional development and remote work | Orivon Edge",
    description:
      "Professional development for corporate roles and international remote work opportunities, run by Orivon Edge Ltd in Maiduguri, Nigeria.",
    heading: "Corporate Track — professional development",
    changefreq: "monthly",
    priority: "0.9",
    pageType: "WebPage",
  },
  {
    path: "/join-hub",
    label: "Join the Hub",
    title: "Join the Hub — incubation, mentorship and partnerships | Orivon Edge",
    description:
      "Apply to the Orivon Edge innovation hub in Maiduguri for incubation, mentorship, partnerships and venture support.",
    heading: "Join the Hub — incubation, mentorship and partnerships",
    changefreq: "monthly",
    priority: "0.8",
    pageType: "WebPage",
  },
  {
    path: "/company",
    label: "Company",
    title: "Company information — ORIVON EDGE LTD, RC 9135897",
    description:
      "Orivon Edge Ltd is a private company limited by shares registered in Nigeria (RC 9135897), with its registered office in Maiduguri, Borno State.",
    heading: "ORIVON EDGE LTD — company information",
    changefreq: "yearly",
    priority: "0.6",
    pageType: "AboutPage",
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact and support — Orivon Edge Ltd",
    description:
      "Support for the apps we publish, privacy and data requests, training, software and partnership enquiries, and our registered office in Maiduguri.",
    heading: "Contact and support — Orivon Edge Ltd",
    changefreq: "yearly",
    priority: "0.7",
    pageType: "ContactPage",
  },
  {
    path: "/privacy",
    label: "Privacy policy",
    title: "Privacy policy — Orivon Edge Ltd",
    description:
      "What personal data Orivon Edge Ltd collects, why, who it is shared with, how long it is kept, and how to ask for a copy or deletion.",
    heading: "Privacy policy — Orivon Edge Ltd",
    changefreq: "yearly",
    priority: "0.4",
    pageType: "WebPage",
  },
  {
    path: "/account-deletion",
    label: "Delete account and data",
    title: "Delete your account and data — Orivon Edge Ltd",
    description:
      "How to ask VisaPaper to delete your account or your data, what is deleted, what is kept and for how long, and who to contact.",
    heading: "Delete your account and data",
    changefreq: "yearly",
    priority: "0.3",
    pageType: "WebPage",
  },
];

const staticRoute = (def: StaticDef): SeoRoute => {
  const url = page(def.path);
  const webPage = {
    "@type": def.pageType,
    "@id": `${url}#webpage`,
    url,
    name: def.title,
    description: def.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-NG",
  };

  const graph: Record<string, unknown>[] = [organizationNode(), websiteNode(), webPage];
  if (def.breadcrumb !== false) graph.push(breadcrumbNode(def.path, def.label));

  return {
    path: def.path,
    title: def.title,
    description: def.description,
    changefreq: def.changefreq,
    priority: def.priority,
    ogType: "website",
    pageType: def.pageType,
    heading: def.heading,
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
  };
};

const STATIC_ROUTES: SeoRoute[] = STATIC_DEFS.map(staticRoute);
const staticByPath = (path: string): SeoRoute => STATIC_ROUTES.find((r) => r.path === path)!;

/** Every indexable route on the site, in sitemap order. */
export const SEO_ROUTES: SeoRoute[] = [
  staticByPath("/"),
  staticByPath("/core-skills-track"),
  staticByPath("/corporate-track"),
  productsListRoute,
  ...PRODUCTS.map(productRoute),
  projectsListRoute,
  ...PROJECTS.map(projectRoute),
  staticByPath("/projects/tera-sift/feedback"),
  blogListRoute,
  ...POSTS.map(postRoute),
  staticByPath("/join-hub"),
  staticByPath("/company"),
  staticByPath("/contact"),
  staticByPath("/privacy"),
  staticByPath("/account-deletion"),
];

/** Look up one route by pathname (no trailing slash). Undefined for a 404. */
export function getSeoRoute(pathname: string): SeoRoute | undefined {
  const clean =
    pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const exact = SEO_ROUTES.find((route) => route.path === clean);
  if (exact) return exact;
  if (clean.startsWith("/projects/")) return undefined;
  if (clean.startsWith("/products/")) return undefined;
  if (clean.startsWith("/blog/")) {
    const post = findPost(clean.slice("/blog/".length));
    return post ? postRoute(post) : undefined;
  }
  // Store listings and the app use these aliases; they show the same page and
  // share its canonical URL.
  if (clean === "/delete-account" || clean === "/delete-data") {
    return SEO_ROUTES.find((route) => route.path === "/account-deletion");
  }
  return SEO_ROUTES.find((route) => route.path === clean);
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const escapeAttr = escapeHtml;

export type HeadTagInput = {
  title: string;
  description: string;
  url: string;
  ogType: "website" | "article";
  robots?: string;
  jsonLd?: Record<string, unknown>;
};

/** The complete head block for one route: title, meta, canonical, social, JSON-LD. */
export function renderSeoHead(input: HeadTagInput): string {
  const { title, description, url, ogType } = input;
  const robots = input.robots ?? "index,follow,max-image-preview:large";
  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    `<meta property="og:site_name" content="Orivon Edge" />`,
    `<meta property="og:locale" content="en_NG" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Orivon Edge" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ];

  if (input.jsonLd) {
    const json = JSON.stringify(input.jsonLd).replace(/</g, "\\u003c");
    lines.push(`<script type="application/ld+json" id="route-jsonld">${json}</script>`);
  }

  return lines.join("\n    ");
}

/** File the prerender script writes for a route. Root stays index.html; others are flat .html files. */
export function outputFileFor(path: string): string {
  return path === "/" ? "index.html" : `${path.replace(/^\//, "")}.html`;
}

/** Meta fields for a route, in the shape the head renderer and RouteMeta use. */
export function metaForRoute(route: SeoRoute) {
  return {
    title: route.title,
    description: route.description,
    url: page(route.path),
    ogType: route.ogType,
    jsonLd: route.jsonLd,
  };
}

/** A no-JavaScript fallback with the page's main text and crawlable links. */
export function renderNoscript(route: SeoRoute): string {
  const links = SEO_ROUTES.filter((r) => r.path !== route.path)
    .map(
      (r) =>
        `<li><a href="${escapeAttr(r.path)}">${escapeHtml(r.heading.split(" — ")[0])}</a></li>`,
    )
    .join("");

  const matched = route.path.startsWith("/projects/")
    ? PROJECTS.find((p) => `/projects/${p.slug}` === route.path)
    : route.path.startsWith("/products/")
      ? PRODUCTS.find((p) => `/products/${p.slug}` === route.path)
      : undefined;
  const liveLink = matched?.url
    ? `<p><a href="${escapeAttr(matched.url)}" rel="noopener">Visit ${escapeHtml(matched.name)}</a></p>`
    : "";
  const downloadLink = matched?.download
    ? `<p><a href="${escapeAttr(matched.download.url)}" download>${escapeHtml(matched.download.label)}</a></p>`
    : "";

  return `<noscript><main><h1>${escapeHtml(route.heading)}</h1><p>${escapeHtml(route.description)}</p>${liveLink}${downloadLink}<nav aria-label="Site links"><ul>${links}</ul></nav></main></noscript>`;
}
