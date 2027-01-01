import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SiteNav from "../components/SiteNav";
import CompanyFooter from "../components/CompanyFooter";
import { PRODUCTS } from "../data/products";

/**
 * The product index.
 *
 * Software that ORIVON EDGE builds and runs itself. Client work stays on
 * /projects.
 */
const Products = () => {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <section className="border-b border-gray-200 pt-16">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 lg:px-10 lg:pb-20 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                // Products
              </span>
              <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.03em] text-gray-900">
                Our products.
                <br />
                <span className="text-gray-400">Made by ORIVON EDGE.</span>
              </h1>
            </div>

            <p className="max-w-[34rem] text-[16px] leading-relaxed text-gray-600">
              Software we build and run ourselves. Each product has its own page with what it
              does, what it runs on, and where to get it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ul className="border-t border-gray-200">
            {PRODUCTS.map((product, i) => (
              <li key={product.slug} className="border-b border-gray-200">
                <Link
                  to={`/products/${product.slug}`}
                  className="group grid grid-cols-[1.75rem_1fr_auto] items-start gap-4 py-7 sm:grid-cols-[2.5rem_1fr_9rem_2rem] sm:items-center sm:gap-5"
                >
                  <span className="mt-1.5 font-mono text-[10px] tabular-nums text-blue-600 sm:mt-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[20px] font-medium leading-tight tracking-[-0.02em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600 sm:text-[23px]">
                      {product.name}
                    </span>
                    <span className="mt-2 block max-w-[42rem] text-[15px] leading-relaxed text-gray-600">
                      {product.tagline}
                    </span>
                  </span>

                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400 sm:block">
                    {product.sector}
                    {product.download && <span className="mt-1 block text-blue-600">Download</span>}
                    {product.url && (
                      <span className={`mt-1 block ${product.download ? "text-gray-400" : "text-blue-600"}`}>
                        Live
                      </span>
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
          <Link
            to="/projects"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400 transition-colors hover:text-gray-900"
          >
            See client work →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0a0a0a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <CompanyFooter />
        </div>
      </footer>
    </div>
  );
};

export default Products;
