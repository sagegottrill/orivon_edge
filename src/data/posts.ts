/**
 * Build notes for the journal at /blog/<slug>.
 *
 * Every claim here comes from the product's own live copy or from the case
 * study in `src/data/projects.ts`. Nothing is invented: no dates, no metrics,
 * no client names that the project does not publish.
 */
export type PostSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, first published. */
  date: string;
  sector: string;
  /** The case study this note is about, by project slug. */
  projectSlug: string;
  sections: PostSection[];
};

export const POSTS: Post[] = [
  {
    slug: "what-a-vin-check-shows-before-you-buy-a-car-in-nigeria",
    title: "What a VIN check shows before you buy a car in Nigeria",
    description:
      "A VIN check can show factory spec, recalls, complaints, auction history and photos before you pay for a car. Here is what CarCelerate checks, and why each part matters.",
    date: "2026-12-27",
    sector: "Automotive",
    projectSlug: "carcelerate",
    sections: [
      {
        paragraphs: [
          "Most car problems cost less to find before you pay than after. A VIN (vehicle identification number) stays with one car for its whole life. CarCelerate, a product built by Orivon Edge for Sprovesti Limited, checks a VIN against several records at once. This note explains what each check gives a buyer.",
        ],
      },
      {
        heading: "1. Factory specification",
        paragraphs: [
          "The VIN tells you how the car left the factory. This matters when a seller describes a car one way and the build record says another.",
        ],
      },
      {
        heading: "2. Safety recalls",
        paragraphs: [
          "A recall is a safety fix the maker must do. A recall check shows if the car has an open recall. You can then ask the seller to show that the fix was done.",
        ],
      },
      {
        heading: "3. Complaints",
        paragraphs: [
          "Owner complaints show what goes wrong with that make, model and year in normal use. They are a useful counterweight to a clean advert.",
        ],
      },
      {
        heading: "4. Auction history and photos",
        paragraphs: [
          "Auction records can show how the car was sold before. Auction photos show its condition at that time. Compare those photos with the car in front of you.",
        ],
      },
      {
        heading: "5. Review by make, model and year",
        paragraphs: [
          "Some problems belong to a whole model year, not to one car. CarCelerate also lets you review a car by make, model and year, with photos and the US safety record.",
        ],
      },
      {
        heading: "6. Landed cost in Nigeria",
        paragraphs: [
          "The price on the lot is not the last cost. CarCelerate adds duty, levies, VAT and clearing, so you can see the landed cost before you commit.",
        ],
      },
      {
        heading: "7. The diagnosis assistant",
        paragraphs: [
          "If the car already makes a noise or shows a warning light, the diagnosis assistant lists ranked causes and quick checks to ask about.",
        ],
      },
      {
        heading: "Start with the VIN",
        paragraphs: [
          "CarCelerate is free on the web. Run the VIN first, then use the review and the landed cost to compare two or three cars on the same footing.",
        ],
      },
    ],
  },
  {
    slug: "how-ndeputa-keeps-a-shop-running-when-the-network-drops",
    title: "How Ndepụta keeps a shop's records when the network drops",
    description:
      "Ndepụta records stock, sales and customer credit for Nigerian shops on web and Android. Here is what it tracks, and why it is built for a poor connection.",
    date: "2026-12-27",
    sector: "Retail software",
    projectSlug: "ndeputa",
    sections: [
      {
        paragraphs: [
          "A shop does not stop trading when the mobile network drops. A sales record that only works online stops with it. Ndepụta, a product built by Orivon Edge for Sprovesti Limited, is built around that fact. The record keeps going when the connection does not.",
        ],
      },
      {
        heading: "What it tracks",
        bullets: [
          "Stock, sales and invoicing in one app.",
          "Customer credit (debtors) and follow-up.",
          "Supplier records.",
          "Daily reports alongside the till.",
        ],
      },
      {
        heading: "Web and Android from one product",
        paragraphs: [
          "Ndepụta runs on the web and on Android. The same product serves the counter, the store room and the owner's phone.",
        ],
      },
      {
        heading: "Built for an unreliable network",
        paragraphs: [
          "The product is offline-first. The work continues when the connection does not, so a dropped bar mid-sale is not a lost sale.",
        ],
      },
      {
        heading: "Free to start",
        paragraphs: [
          "A shop can try Ndepụta before paying for it. That lets a retailer test the records on their own stock first.",
        ],
      },
    ],
  },
];

export const findPost = (slug?: string) => POSTS.find((p) => p.slug === slug);
