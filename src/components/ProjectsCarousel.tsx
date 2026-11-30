import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/projects";

/**
 * The projects carousel.
 *
 * A scroll-snap rail rather than a slider library: on a phone it is a native
 * swipe, on a desktop the arrows move one card and the rail drifts on its own
 * every few seconds. Autoplay stops for hover, focus, a hidden tab and
 * `prefers-reduced-motion` — a carousel nobody can stop is a bug.
 */
const ProjectsCarousel = () => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const cardStep = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 420;
    const card = rail.querySelector<HTMLElement>("[data-card]");
    return (card?.offsetWidth ?? 420) + 20;
  }, []);

  const nudge = useCallback(
    (direction: 1 | -1) => {
      const rail = railRef.current;
      if (!rail) return;

      const max = rail.scrollWidth - rail.clientWidth;
      if (max <= 0) return;

      const step = cardStep();
      let next = rail.scrollLeft + direction * step;

      if (direction === 1 && rail.scrollLeft >= max - 8) next = 0;
      if (direction === -1 && rail.scrollLeft <= 8) next = max;

      rail.scrollTo({ left: next, behavior: "smooth" });
    },
    [cardStep],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      nudge(1);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused, nudge]);

  const onScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setProgress(max > 0 ? rail.scrollLeft / max : 0);
  };

  return (
    <section className="bg-[#0a0a0a] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              // Projects
            </span>
            <h2 className="mt-6 text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-white">
              Our projects
              <br />
              <span className="text-white/45">in production.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/projects"
              className="mr-2 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 transition-colors hover:text-white sm:block"
            >
              All projects
            </Link>
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Previous project"
              aria-controls="projects-rail"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/60"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Next project"
              aria-controls="projects-rail"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/60"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          id="projects-rail"
          ref={railRef}
          role="region"
          aria-label="Projects"
          tabIndex={0}
          onScroll={onScroll}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              nudge(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              nudge(-1);
            }
          }}
          className="mt-10 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((project, i) => (
            <article
              key={project.slug}
              data-card
              className="w-[84%] shrink-0 snap-start sm:w-[380px] lg:w-[420px]"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="group flex h-full flex-col justify-between border border-white/10 p-7 transition-colors duration-300 hover:border-white/35"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                    <span>
                      {String(i + 1).padStart(2, "0")} · {project.sector}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-7 text-[24px] font-medium leading-tight tracking-[-0.02em] text-white transition-colors duration-200 group-hover:text-blue-400">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-white/55">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-9 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
                    Case study
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-6">
          <div className="h-px flex-1 bg-white/10">
            <div
              className="h-px bg-white/60 transition-[width] duration-300 ease-out"
              style={{ width: `${Math.max(6, progress * 100)}%` }}
            />
          </div>
          <Link
            to="/projects"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 transition-colors hover:text-white sm:hidden"
          >
            All projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarousel;
