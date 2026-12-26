import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE, getSeoRoute, metaForRoute } from "../seo";

/**
 * Per-route title, description, canonical URL, social tags and JSON-LD.
 *
 * The route list lives in `src/seo.ts`. The build writes the same tags into a
 * static HTML file for every route (scripts/prerender.mjs), so a crawler that
 * does not run JavaScript sees the right head before this code executes. This
 * component keeps the head in step during client-side navigation.
 *
 * Rendered once, inside BrowserRouter, in App.tsx.
 */
function setMeta(selector: string, attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setJsonLd(jsonLd: Record<string, unknown> | null) {
  let el = document.head.querySelector<HTMLScriptElement>('script[id="route-jsonld"]');
  if (!jsonLd) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = "route-jsonld";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(jsonLd);
}

const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = getSeoRoute(pathname);
    const home = getSeoRoute("/")!;
    const meta = metaForRoute(route ?? home);

    document.title = meta.title;
    setMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      route ? "index,follow,max-image-preview:large" : "noindex,follow",
    );
    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:url"]', "property", "og:url", meta.url);
    setMeta('meta[property="og:type"]', "property", "og:type", meta.ogType);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = route ? meta.url : SITE + pathname;
    setJsonLd(route ? meta.jsonLd : null);
  }, [pathname]);

  return null;
};

export default RouteMeta;
