import React from 'react';
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import CompanyFooter from "../components/CompanyFooter";
import SiteNav from "../components/SiteNav";
import Hero from "../components/Hero";
import ProjectsCarousel from "../components/ProjectsCarousel";
import { COMPANY } from "../lib/company";
import { PROJECTS } from "../data/projects";

/** The newest case studies, shown on the home page above the trusted-by row. */
const LATEST_SLUGS = ["dima", "carcelerate", "fleetopsx", "kiuth-website", "sos-afrika"];
const LATEST = LATEST_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof PROJECTS)[number] => Boolean(p),
);

/** The studio's own products, shown in their own section on the home page. */
const OWN_PRODUCT_SLUGS = ["tera-sift"];
const OWN_PRODUCTS = OWN_PRODUCT_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof PROJECTS)[number] => Boolean(p),
);


const PARTNERS = [
  { src: "/partners/bictda.webp", alt: "BICTDA" },
  { src: "/partners/logo2.webp", alt: "Partner logo" },
  { src: "/partners/aaaa.webp", alt: "Beeloveds House" },
  { src: "/partners/sav-women.webp", alt: "SAV Women Foundation" },
  { src: "/partners/lvvv.webp", alt: "Partner logo" },
  { src: "/partners/lssogo.webp", alt: "Partner logo" },
  { src: "/partners/808.webp", alt: "Partner logo" },
  { src: "/partners/logoaq.webp", alt: "Partner logo" },
  { src: "/partners/bswa.webp", alt: "BSWA" },
  { src: "/partners/nash.webp", alt: "Nash" },
  { src: "/partners/ss.webp", alt: "Partner logo" },
];

const SERVICES = [
  { label: "Tech Training", to: "/core-skills-track" },
  { label: "Startup Incubation", to: "/join-hub" },
  { label: "Custom Development", to: "/projects" },
  { label: "Digital Consulting", to: "/contact" },
];

const TRACKS = [
  {
    title: "Core Skills Track",
    body: "Hands-on training with real project experience in AI, Cloud Computing, Data Science, and Cybersecurity.",
    cta: "Apply Now",
    to: "/core-skills-track",
  },
  {
    title: "Corporate Track",
    body: "Professional development for corporate roles and international remote work opportunities.",
    cta: "Join Track",
    to: "/corporate-track",
  },
];

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-white">

            <SiteNav variant="hero" />

            <Hero />

            {/* Who We Are */}
            <section id="about" className="scroll-mt-16 bg-white py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
                        <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                                // About us
                            </span>

                            <h2 className="mt-6 text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-gray-900">
                                We are global
                                <br />
                                <span className="text-gray-400">innovators.</span>
                            </h2>

                            <div className="mt-7 max-w-[34rem] space-y-5 text-[16px] leading-relaxed text-gray-600">
                                <p>
                                    Orivon Edge is a global venture studio and digital agency that builds AI-driven
                                    startups and delivers powerful technology solutions for businesses worldwide.
                                </p>
                                <p>
                                    We systematically build, de-risk, and scale innovative startups while delivering
                                    high-fidelity enterprise solutions for organizations, NGOs, and businesses across
                                    all sectors.
                                </p>
                                <p>
                                    Unlike traditional incubators, we function as a vital implementation partner
                                    ensuring compliance, delivering measurable policy outcomes, and bridging the gap
                                    between innovation and institutional deployment.
                                </p>
                            </div>

                            <dl className="mt-9 grid max-w-[34rem] grid-cols-1 gap-x-8 gap-y-3 border-t border-gray-200 pt-6 sm:grid-cols-2">
                                {["Development", "Innovation", "Creative Enterprise", "Consulting"].map((item) => (
                                    <div key={item} className="flex items-baseline gap-3">
                                        <span className="font-mono text-[10px] text-gray-300">/</span>
                                        <dt className="text-[15px] text-gray-700">{item}</dt>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <figure className="relative overflow-hidden rounded-[28px] bg-gray-100">
                            <img
                                src="/ORI/what-we-do-1200.webp"
                                srcSet="/ORI/what-we-do-400.webp 400w, /ORI/what-we-do-600.webp 600w, /ORI/what-we-do-1200.webp 1200w"
                                sizes="(min-width: 1024px) 45vw, 100vw"
                                alt="An Orivon Edge team working together"
                                width={1200}
                                height={1320}
                                loading="lazy"
                                decoding="async"
                                className="aspect-[10/11] w-full object-cover"
                            />
                        </figure>
                    </div>
                </div>
            </section>

            <ProjectsCarousel />

            {/* Latest work */}
            <section className="border-t border-gray-200 bg-white py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                                // Latest work
                            </span>
                            <h2 className="mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] font-medium leading-[1.05] tracking-[-0.03em] text-gray-900">
                                Newest
                                <br />
                                <span className="text-gray-400">case studies.</span>
                            </h2>
                        </div>
                        <Link
                            to="/projects"
                            className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400 transition-colors hover:text-gray-900"
                        >
                            All projects
                        </Link>
                    </div>

                    <ul className="mt-10 border-t border-gray-200">
                        {LATEST.map((project, i) => (
                            <li key={project.slug} className="border-b border-gray-200">
                                <Link
                                    to={`/projects/${project.slug}`}
                                    className="group grid grid-cols-[1.75rem_1fr_auto] items-start gap-4 py-6 sm:grid-cols-[2.5rem_1fr_9rem_2rem] sm:items-center sm:gap-5"
                                >
                                    <span className="mt-1.5 font-mono text-[10px] tabular-nums text-blue-600 sm:mt-0">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-[20px] font-medium leading-tight tracking-[-0.02em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600 sm:text-[22px]">
                                            {project.name}
                                        </span>
                                        <span className="mt-1.5 block max-w-[42rem] text-[15px] leading-relaxed text-gray-600">
                                            {project.tagline}
                                        </span>
                                    </span>
                                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400 sm:block">
                                        {project.sector}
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

            {/* Trusted By Section */}
            <section className="border-y border-gray-200 bg-white py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                        // Trusted By Leading Organizations
                    </p>
                </div>

                {/* One quiet row that drifts. pause-on-hover, and it stops for
                    anyone who asked for less motion. */}
                <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                    <div className="partner-track flex w-max items-center gap-14 sm:gap-20">
                        {[...PARTNERS, ...PARTNERS].map((partner, i) => (
                            <img
                                key={`${partner.src}-${i}`}
                                src={partner.src}
                                alt={i < PARTNERS.length ? partner.alt : ""}
                                aria-hidden={i >= PARTNERS.length || undefined}
                                width={120}
                                height={120}
                                loading="lazy"
                                decoding="async"
                                className="h-10 w-auto shrink-0 object-contain opacity-90 transition duration-300 hover:opacity-100 sm:h-12"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Statement */}
            <section className="bg-[#0a0a0a] py-20 lg:py-28">
                <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
                    <blockquote className="text-[clamp(1.6rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-white/90">
                        &ldquo;Innovation drives real change when it creates{" "}
                        <span className="text-white/45">meaningful impact</span> for communities
                        worldwide.&rdquo;
                    </blockquote>

                    <div className="mt-10 flex items-center gap-4">
                        <span className="h-px w-10 bg-white/20" />
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                            Orivon Edge Team
                        </p>
                    </div>
                </div>
            </section>

            {/* Training Programs */}
            <section id="programmes" className="scroll-mt-16 bg-white py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-20">
                        <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                                // Education
                            </span>

                            <h2 className="mt-6 text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-gray-900">
                                TRAINING
                                <br />
                                <span className="text-blue-600">PROGRAMS.</span>
                            </h2>

                            <p className="mt-7 max-w-[28rem] text-[16px] leading-relaxed text-gray-600">
                                Industry-standard training that gives you the exact skills companies are
                                looking for.
                            </p>
                        </div>

                        <div className="border-t border-gray-200">
                            {TRACKS.map((track, i) => (
                                <div key={track.title} className="border-b border-gray-200 py-8">
                                    <div className="flex items-baseline gap-4">
                                        <span className="font-mono text-[10px] tabular-nums text-blue-600">
                                            0{i + 1}
                                        </span>
                                        <h3 className="text-[22px] font-medium tracking-[-0.02em] text-gray-900">
                                            {track.title}
                                        </h3>
                                    </div>

                                    <p className="mt-3 max-w-[32rem] text-[15px] leading-relaxed text-gray-600">
                                        {track.body}
                                    </p>

                                    <Link
                                        to={track.to}
                                        className="group mt-6 inline-flex items-center gap-3 rounded-full border border-gray-300 py-2 pl-5 pr-2 text-sm font-medium text-gray-900 transition-colors duration-200 hover:border-gray-900"
                                    >
                                        {track.cta}
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </span>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Products */}
            <section id="products" className="scroll-mt-16 border-t border-gray-200 bg-white py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="flex flex-wrap items-end justify-between gap-8">
                        <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                                // Products
                            </span>
                            <h2 className="mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] font-medium leading-[1.05] tracking-[-0.03em] text-gray-900">
                                Our products.
                                <br />
                                <span className="text-gray-400">Made by ORIVON EDGE.</span>
                            </h2>
                        </div>
                        <p className="max-w-[26rem] text-[15px] leading-relaxed text-gray-600">
                            Software we build and run ourselves.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {OWN_PRODUCTS.map((product) => (
                            <Link
                                key={product.slug}
                                to={`/projects/${product.slug}`}
                                className="group flex flex-col overflow-hidden border border-gray-200 bg-white transition-colors duration-200 hover:border-gray-900"
                            >
                                {product.screenshot && (
                                    <div className="aspect-[16/10] overflow-hidden border-b border-gray-200 bg-gray-50">
                                        <img
                                            src={product.screenshot}
                                            alt={`${product.name} dashboard`}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                                        />
                                    </div>
                                )}
                                <div className="flex flex-1 flex-col justify-between gap-8 p-7">
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                                            {product.sector} · {product.year}
                                        </span>
                                        <h3 className="mt-4 text-[26px] font-medium leading-tight tracking-[-0.02em] text-gray-900 transition-colors duration-200 group-hover:text-blue-600">
                                            {product.name}
                                        </h3>
                                        <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
                                            {product.tagline}
                                        </p>
                                    </div>
                                    <span className="inline-flex w-fit items-center gap-3 rounded-full border border-gray-300 py-2 pl-5 pr-2 text-sm font-medium text-gray-900 transition-colors duration-200 group-hover:border-gray-900">
                                        View product
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </span>
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

{/* Section Separator */}
            <div className="bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="border-t border-gray-200"></div>
                </div>
            </div>








            {/* Contact Section */}
            <section id="contact" className="relative overflow-hidden bg-[#0a0a0a]">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-45"
                >
                    <source src="/rok.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.97)_0%,rgba(10,10,10,0.9)_55%,rgba(10,10,10,0.75)_100%)]" />

                <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
                    <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                                // Contact
                            </span>

                            <h2 className="mt-6 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
                                Get Started
                                <br />
                                <span className="text-white/45">Today.</span>
                            </h2>

                            <p className="mt-6 max-w-[28rem] text-[16px] leading-relaxed text-white/60">
                                Ready to join our innovation hub? Reach out for training, incubation, or
                                partnerships.
                            </p>

                            <div className="mt-10 max-w-[30rem] border-t border-white/10">
                                <a
                                    href={`mailto:${COMPANY.email}`}
                                    className="group flex items-center justify-between gap-4 border-b border-white/10 py-4"
                                >
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                                        Email
                                    </span>
                                    <span className="flex items-center gap-2 text-[15px] text-white/85 group-hover:text-white">
                                        {COMPANY.email}
                                        <ArrowUpRight className="h-4 w-4 opacity-40 transition-opacity group-hover:opacity-100" />
                                    </span>
                                </a>

                                <a
                                    href={`tel:${COMPANY.phoneHref}`}
                                    className="group flex items-center justify-between gap-4 border-b border-white/10 py-4"
                                >
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                                        Phone
                                    </span>
                                    <span className="flex items-center gap-2 text-[15px] text-white/85 group-hover:text-white">
                                        {COMPANY.phone}
                                        <ArrowUpRight className="h-4 w-4 opacity-40 transition-opacity group-hover:opacity-100" />
                                    </span>
                                </a>

                                <div className="flex items-center justify-between gap-4 border-b border-white/10 py-4">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                                        Office
                                    </span>
                                    <span className="text-[15px] text-white/85">Borno State, Nigeria</span>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center gap-6">
                                <a
                                    href="https://www.instagram.com/orivonedge"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="text-white/40 transition-colors hover:text-white"
                                >
                                    <Instagram className="h-4 w-4" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/company/orivonedge"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="text-white/40 transition-colors hover:text-white"
                                >
                                    <Linkedin className="h-4 w-4" />
                                </a>
                            </div>
                        </div>

                        <div className="border-t border-white/10 lg:pt-2">
                            <Link
                                to="/core-skills-track"
                                className="group flex items-center justify-between gap-6 border-b border-white/10 py-6"
                            >
                                <span>
                                    <span className="block text-[19px] font-medium tracking-[-0.01em] text-white">
                                        Join Training
                                    </span>
                                    <span className="mt-1 block text-[14px] text-white/50">
                                        Professional development programs
                                    </span>
                                </span>
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                                    <ArrowUpRight className="h-4 w-4" />
                                </span>
                            </Link>

                            <Link
                                to="/join-hub"
                                className="group flex items-center justify-between gap-6 border-b border-white/10 py-6"
                            >
                                <span>
                                    <span className="block text-[19px] font-medium tracking-[-0.01em] text-white">
                                        Startup Incubation
                                    </span>
                                    <span className="mt-1 block text-[14px] text-white/50">
                                        Mentorship &amp; incubation
                                    </span>
                                </span>
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-transform duration-200 ease-out group-hover:-rotate-45">
                                    <ArrowUpRight className="h-4 w-4" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 bg-[#0a0a0a] py-14 text-white lg:py-16">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
                        <div>
                            <p className="text-[15px] font-medium tracking-[-0.01em]">
                                ORIVON <span className="text-white/45">EDGE</span>
                            </p>
                            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/50">
                                A global innovation hub dedicated to nurturing creativity,
                                technology, and entrepreneurship worldwide.
                            </p>
                        </div>

                        <nav aria-label="Quick links">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                                Quick Links
                            </p>
                            <ul className="mt-3 border-t border-white/10">
                                {[
                                    ["About", "#about"],
                                    ["Programmes", "#programmes"],
                                    ["Projects", "/projects"],
                                    ["Writing", "/blog"],
                                    ["Contact", "#contact"],
                                ].map(([label, href]) => (
                                    <li key={label} className="border-b border-white/10">
                                        {href.startsWith("/") ? (
                                            <Link
                                                to={href}
                                                className="block py-2.5 text-[14px] text-white/55 transition-colors hover:text-white"
                                            >
                                                {label}
                                            </Link>
                                        ) : (
                                            <a
                                                href={href}
                                                className="block py-2.5 text-[14px] text-white/55 transition-colors hover:text-white"
                                            >
                                                {label}
                                            </a>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                                Services
                            </p>
                            <ul className="mt-3 border-t border-white/10 text-[14px] text-white/55">
                                {SERVICES.map((item) => (
                                    <li key={item.label} className="border-b border-white/10">
                                        <Link
                                            to={item.to}
                                            className="block py-2.5 transition-colors hover:text-white"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <CompanyFooter />

                    <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
                        © 2025 Orivon Edge. All Rights Reserved
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
