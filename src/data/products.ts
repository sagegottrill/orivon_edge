import type { Project } from "./projects";

/**
 * Software that ORIVON EDGE builds and runs itself.
 *
 * Product pages live at /products/:slug. Client work stays in PROJECTS and
 * lives at /projects/:slug.
 */
export const PRODUCTS: Project[] = [
  {
    slug: "tera-sift",
    name: "TeraSift",
    sector: "Desktop software",
    year: "2026",
    tagline: "See where your disk space went, and know what is safe to remove.",
    summary:
      "TeraSift is a local Windows desktop app from ORIVON EDGE. It scans the drive, shows the biggest folders and files, and labels each cleanup item in plain words: safe to remove, check first, use its own tool, or do not delete by hand. Scan data stays on the PC. Optional usage events and crash reports are off by default, and neither sends file names or folder paths.",
    built: [
      "A full-drive scan with a folder map, large-file list, duplicate finder and cleanup groups.",
      "Plain-language file guidance, with manual delete blocked for files Windows owns.",
      "A holding folder for undo, typed confirmation for permanent delete, and protected folders.",
      "A Windows build that checks for updates on start and never installs them by itself.",
    ],
    stack: ["Rust", "Windows", "Local web dashboard"],
    download: {
      url: "/downloads/TeraSift-1.0.2.exe",
      label: "Download for Windows",
      meta: "TeraSift-1.0.2.exe · 3.6 MB · Windows",
    },
    audience:
      "A Windows user whose drive is filling up and who wants to know what each large file is before removing it.",
    screenshot: "/projects/tera-sift.png",
  },
];

export const findProduct = (slug?: string) => PRODUCTS.find((p) => p.slug === slug);
