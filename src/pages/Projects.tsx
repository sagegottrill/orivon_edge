import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SiteNav from "../components/SiteNav";
import CompanyFooter from "../components/CompanyFooter";
import { COMPANY } from "../lib/company";
import { PROJECTS } from "../data/projects";

/**
 * The project index.
 *
 * One hairline row per project, each linking to its case study. The rows carry
 * only what is checkable: what it does, who it is for, and whether it is live.
 */
const Projects = () => {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <section className="border-b border-gray-200 pt-16">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 lg:px-10 lg:pb-20 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                // Projects
              </span>
              <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.03em] text-gray-900">
                {PROJECTS.length} projects.
                <br />
                <span className="text-gray-400">All in production.</span>
              </h1>
            </div>

            <p className="max-w-[34rem] text-[16px] leading-relaxed text-gray-600">
              Client platforms, products and internal tools — each one has its own case study
              with what it does, what was built and where it runs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ul className="border-t border-gray-200">
            {PROJECTS.map((project, i) => (
              <li key={project.slug} className="border-b border-gray-200">
                <Link
                  to={`/projects/${project.slug}`}
                  className="group grid grid-cols-[1.75rem_1fr_auto] items-start gap-4 py-7 sm:grid-cols-[2.5rem_1fr_9rem_2rem] sm:items-center sm:gap-5"
                >
                  <span className="mt-1.5 font-mono text-[10px] tabular-nums text-blue-600 sm:mt-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[20px] font-medium leading-tight tracking-[-0.02em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600 sm:text-[23px]">
                      {project.name}
                    </span>
                    <span className="mt-2 block max-w-[42rem] text-[15px] leading-relaxed text-gray-600">
                      {project.tagline}
                    </span>
                    {project.client && (
                      <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                        {project.client}
                      </span>
                    )}
                  </span>

                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400 sm:block">
                    {project.sector}
                    {project.download && (
                      <span className="mt-1 block text-blue-600">Download</span>
                    )}
                    {project.url && (
                      <span className={`mt-1 block ${project.download ? "text-gray-400" : "text-blue-600"}`}>Live</span>
                    )}
                    {project.store?.play && (
                      <span className="mt-1 block text-gray-400">Play Store</span>
                    )}
                  </span>

                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-900 transition-all duration-300 ease-out group-hover:border-gray-900 group-hover:-rotate-45 sm:mt-0"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="border-t border-gray-200 pt-10">
            <p className="max-w-[38rem] text-[16px] leading-relaxed text-gray-600">
              Building something in one of these sectors? The fastest route is a short email:
              what it is, who it is for, and when it has to be live.
            </p>
            <Link
              to="/join-hub"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-gray-300 py-2 pl-5 pr-2 text-sm font-medium text-gray-900 transition-colors duration-200 hover:border-gray-900"
            >
              Start a project
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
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

export default Projects;
