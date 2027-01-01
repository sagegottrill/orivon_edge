import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import SiteNav from "../components/SiteNav";
import CompanyFooter from "../components/CompanyFooter";
import { COMPANY } from "../lib/company";
import { PROJECTS, findProject } from "../data/projects";
import NotFound from "./NotFound";

/**
 * The store buttons, in the order they appear. A new store is one entry here
 * plus its key in `Project["store"]` — no second copy of the markup.
 */
const STORE_LINKS = [
  { key: "play", label: "Google Play" },
  { key: "apple", label: "App Store" },
] as const;

/**
 * One project, in full.
 *
 * The template is deliberately short: what it is, what was built, what it runs
 * on, and where it lives. Every string comes from `src/data/projects.ts`, so a
 * new project is one entry there — no page to hand-write.
 */
const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = findProject(slug);

  if (!project) return <NotFound />;

  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  // Three related case studies: same sector first, then the rest in list order.
  const related = [...PROJECTS]
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => Number(b.sector === project.sector) - Number(a.sector === project.sector))
    .slice(0, 3);

  const storeLinks = STORE_LINKS.flatMap(({ key, label }) => {
    const href = project.store?.[key];
    return href ? [{ label, href }] : [];
  });

  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <section className="pt-16">
        <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400 transition-colors hover:text-gray-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All projects
          </Link>
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 lg:px-10 lg:pb-20 lg:pt-14">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                {project.sector} · {project.year}
              </span>

              <h1 className="mt-6 text-[clamp(2.3rem,5.4vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.035em] text-gray-900">
                {project.name}
              </h1>

              {project.client && (
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-gray-400">
                  For {project.client}
                </p>
              )}

              <p className="mt-7 max-w-[36rem] text-[clamp(1.05rem,1.8vw,1.3rem)] leading-relaxed tracking-[-0.01em] text-gray-700">
                {project.tagline}
              </p>

              {project.audience && (
                <div className="mt-8 max-w-[34rem] border-t border-gray-200 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
                    Who it is for
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{project.audience}</p>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 pt-6 lg:border-t-0 lg:pt-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
                Stack
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-gray-200 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-gray-500"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {(project.download || project.url || storeLinks.length > 0) && (
                <div className="mt-7">
                  <div className="flex flex-wrap items-center gap-3">
                    {project.download && (
                      <a
                        href={project.download.url}
                        download
                        className="group inline-flex items-center gap-3 rounded-full bg-gray-900 py-2 pl-5 pr-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700"
                      >
                        {project.download.label}
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-600 transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                          <Download className="h-4 w-4" />
                        </span>
                      </a>
                    )}

                    {project.slug === "space-analyzer" && (
                      <Link
                        to="/projects/space-analyzer/feedback"
                        className="group inline-flex items-center gap-3 rounded-full border border-gray-300 py-2 pl-5 pr-2 text-sm font-medium text-gray-900 transition-colors duration-200 hover:border-gray-900"
                      >
                        Feedback board
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    )}

                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-center gap-3 rounded-full border border-gray-300 py-2 pl-5 pr-2 text-sm font-medium text-gray-900 transition-colors duration-200 hover:border-gray-900"
                      >
                        {project.urlLabel ?? "Open"}
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    )}

                    {storeLinks.map(({ label, href }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-center gap-2 rounded-full border border-gray-300 py-2.5 pl-5 pr-4 font-mono text-[10px] uppercase tracking-[0.16em] text-gray-600 transition-colors duration-200 hover:border-gray-900 hover:text-gray-900"
                      >
                        {label}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-rotate-45" />
                      </a>
                    ))}
                  </div>
                  {project.download?.meta && (
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                      {project.download.meta}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {project.screenshot && (
        <section className="pb-14 lg:pb-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <img
              src={project.screenshot}
              alt={`${project.name} in production`}
              loading="lazy"
              className="block max-h-[30rem] w-full border border-gray-200 object-cover object-top"
            />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
              The product as it runs today
            </p>
          </div>
        </section>
      )}

      <section className="bg-[#0a0a0a] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                // Overview
              </span>
              <p className="mt-6 max-w-[30rem] text-[16px] leading-relaxed text-white/65">
                {project.summary}
              </p>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                // What we built
              </span>
              <ul className="mt-6 border-t border-white/10">
                {project.built.map((line) => (
                  <li
                    key={line}
                    className="border-b border-white/10 py-4 text-[15px] leading-relaxed text-white/70"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-200 py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            to={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
                Next project
              </span>
              <span className="mt-2 block text-[clamp(1.4rem,3vw,2.2rem)] font-medium tracking-[-0.02em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600">
                {next.name}
              </span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-900 transition-all duration-300 ease-out group-hover:border-gray-900 group-hover:-rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      <section className="border-b border-gray-200 py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
            More projects
          </p>
          <ul className="mt-5 grid gap-x-10 border-t border-gray-200 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="border-b border-gray-200">
                <Link
                  to={`/projects/${item.slug}`}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="min-w-0">
                    <span className="block text-[17px] font-medium tracking-[-0.01em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600">
                      {item.name}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                      {item.sector}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 group-hover:-rotate-45 group-hover:text-gray-900" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0a0a0a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <CompanyFooter />
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
            © 2025 {COMPANY.displayName}. All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CaseStudy;
