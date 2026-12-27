import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteNav from "../components/SiteNav";
import CompanyFooter from "../components/CompanyFooter";
import { COMPANY } from "../lib/company";
import { POSTS, findPost } from "../data/posts";
import { findProject } from "../data/projects";
import NotFound from "./NotFound";

/** One build note, in full. All text comes from `src/data/posts.ts`. */
const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = findPost(slug);

  if (!post) return <NotFound />;

  const index = POSTS.findIndex((p) => p.slug === post.slug);
  const next = POSTS[(index + 1) % POSTS.length];
  const project = findProject(post.projectSlug);

  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <article>
        <section className="pt-16">
          <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400 transition-colors hover:text-gray-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All writing
            </Link>
          </div>

          <div className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
              {post.sector} ·{" "}
              {new Date(post.date + "T00:00:00Z").toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </span>

            <h1 className="mt-6 text-[clamp(2.1rem,5vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-gray-900">
              {post.title}
            </h1>

            <p className="mt-6 max-w-[38rem] text-[clamp(1.05rem,1.8vw,1.25rem)] leading-relaxed text-gray-700">
              {post.description}
            </p>
          </div>
        </section>

        <section className="border-t border-gray-200">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
            {post.sections.map((section, i) => (
              <div key={i} className={i > 0 ? "mt-10 border-t border-gray-200 pt-10" : ""}>
                {section.heading && (
                  <h2 className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-gray-900">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs?.map((para) => (
                  <p
                    key={para}
                    className="mt-4 text-[16px] leading-relaxed text-gray-600 first:mt-0 [h2+&]:mt-4"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-5 border-t border-gray-200">
                    {section.bullets.map((line) => (
                      <li
                        key={line}
                        className="border-b border-gray-200 py-3 text-[16px] leading-relaxed text-gray-600"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {project && (
          <section className="border-t border-gray-200 py-12">
            <div className="mx-auto max-w-3xl px-5 sm:px-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
                The product
              </span>
              <Link
                to={`/projects/${project.slug}`}
                className="group mt-4 flex items-center justify-between gap-6"
              >
                <span>
                  <span className="block text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600">
                    {project.name}
                  </span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-gray-600">
                    {project.tagline}
                  </span>
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-900 transition-all duration-300 ease-out group-hover:border-gray-900 group-hover:-rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </section>
        )}

        <section className="border-y border-gray-200 py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Link
              to={`/blog/${next.slug}`}
              className="group flex items-center justify-between gap-6"
            >
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
                  Next note
                </span>
                <span className="mt-2 block text-[clamp(1.4rem,3vw,2.2rem)] font-medium tracking-[-0.02em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600">
                  {next.title}
                </span>
              </span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-900 transition-all duration-300 ease-out group-hover:border-gray-900 group-hover:-rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </section>
      </article>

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

export default BlogPost;
