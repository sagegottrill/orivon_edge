import type { Project } from "./projects";

/**
 * Software that ORIVON EDGE builds and runs itself.
 *
 * Product pages live at /products/:slug. Client work stays in PROJECTS and
 * lives at /projects/:slug.
 */
export const PRODUCTS: Project[] = [
  {
    slug: "voidscan",
    name: "VoidScan",
    sector: "Desktop software",
    year: "2026",
    tagline: "Built in Rust for speed. See where your disk space went, and know what is safe to remove.",
    summary:
      "VoidScan is a local Windows desktop app from ORIVON EDGE, written in Rust for fast scanning. It scans the drive, shows the biggest folders and files, and labels each cleanup item in plain words: safe to remove, check first, use its own tool, or do not delete by hand. Scan data stays on the PC. Optional usage events and crash reports are off by default, and neither sends file names or folder paths.",
    built: [
      "A full-drive scan with a folder map, large-file list, duplicate finder and cleanup groups.",
      "Plain-language file guidance, with manual delete blocked for files Windows owns.",
      "A holding folder for undo, typed confirmation for permanent delete, and protected folders.",
      "A Windows build that checks for updates on start and never installs them by itself.",
      "A per-user Windows installer with a Start menu entry and clean uninstall.",
    ],
    stack: ["Rust", "Windows", "Local web dashboard"],
    download: {
      url: "/downloads/VoidScan-Setup-1.0.3.exe",
      label: "Download for Windows",
      meta: "VoidScan-Setup-1.0.3.exe · 3.0 MB · Windows",
    },
    audience:
      "A Windows user whose drive is filling up and who wants to know what each large file is before removing it.",
    screenshot: "/projects/voidscan.png",
  },
];

export const findProduct = (slug?: string) => PRODUCTS.find((p) => p.slug === slug);
