import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteNav from "../components/SiteNav";
import CompanyFooter from "../components/CompanyFooter";
import { COMPANY } from "../lib/company";

type FeedbackItem = {
  id: string;
  title: string;
  details: string;
  name: string;
  status: string;
  createdAt: string;
};

const API_FEEDBACK = "/api/space-analyzer-feedback";
const API_NOTIFY = "/api/space-analyzer-notify";

const SpaceAnalyzerFeedback = () => {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [posting, setPosting] = useState(false);
  const [postMessage, setPostMessage] = useState("");
  const [postError, setPostError] = useState("");

  const [email, setEmail] = useState("");
  const [signing, setSigning] = useState(false);
  const [signupMessage, setSignupMessage] = useState("");
  const [signupError, setSignupError] = useState("");

  const loadFeedback = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await fetch(API_FEEDBACK);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load feedback.");
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Could not load feedback.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  const postFeedback = async (event: FormEvent) => {
    event.preventDefault();
    setPosting(true);
    setPostMessage("");
    setPostError("");
    try {
      const res = await fetch(API_FEEDBACK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, details, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send feedback.");
      setTitle("");
      setDetails("");
      setPostMessage("Thank you. Your note is on the board.");
      await loadFeedback();
    } catch (err) {
      setPostError(err instanceof Error ? err.message : "Could not send feedback.");
    } finally {
      setPosting(false);
    }
  };

  const signup = async (event: FormEvent) => {
    event.preventDefault();
    setSigning(true);
    setSignupMessage("");
    setSignupError("");
    try {
      const res = await fetch(API_NOTIFY, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save your email.");
      setEmail("");
      setSignupMessage(
        data.already
          ? "You are already on the list."
          : data.emailSent
            ? "You are on the list. Check your inbox for the welcome note."
            : "You are on the list."
      );
    } catch (err) {
      setSignupError(err instanceof Error ? err.message : "Could not save your email.");
    } finally {
      setSigning(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <section className="pt-16">
        <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
          <Link
            to="/projects/space-analyzer"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400 transition-colors hover:text-gray-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Space Analyzer
          </Link>

          <span className="mt-10 block font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
            Space Analyzer · Feedback
          </span>
          <h1 className="mt-5 max-w-[40rem] text-[clamp(2.1rem,4.8vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-gray-900">
            Tell us what to fix next.
          </h1>
          <p className="mt-5 max-w-[34rem] text-[16px] leading-relaxed text-gray-600">
            Report a problem or ask for a feature. Every note is read. Please do not
            paste file names, folder paths or anything private.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
              // New note
            </p>
            <form onSubmit={postFeedback} className="mt-6 border-t border-gray-200">
              <label className="block border-b border-gray-200 py-4" htmlFor="fb-title">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                  Title
                </span>
                <input
                  id="fb-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={120}
                  required
                  placeholder="What is the problem or idea?"
                  className="mt-2 w-full border-0 border-b border-gray-300 bg-transparent pb-2 text-[15px] text-gray-900 outline-none focus:border-gray-900"
                />
              </label>
              <label className="block border-b border-gray-200 py-4" htmlFor="fb-details">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                  Details
                </span>
                <textarea
                  id="fb-details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  maxLength={2000}
                  rows={5}
                  required
                  placeholder="What happened, or what would help?"
                  className="mt-2 w-full resize-y border-0 border-b border-gray-300 bg-transparent pb-2 text-[15px] text-gray-900 outline-none focus:border-gray-900"
                />
              </label>
              <label className="block border-b border-gray-200 py-4" htmlFor="fb-name">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                  Name (optional)
                </span>
                <input
                  id="fb-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                  placeholder="Leave blank to post as anonymous"
                  className="mt-2 w-full border-0 border-b border-gray-300 bg-transparent pb-2 text-[15px] text-gray-900 outline-none focus:border-gray-900"
                />
              </label>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={posting}
                  className="rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
                >
                  {posting ? "Sending…" : "Post feedback"}
                </button>
                {postMessage && <p className="text-sm text-gray-600">{postMessage}</p>}
                {postError && <p className="text-sm text-red-600">{postError}</p>}
              </div>
            </form>

            <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
              // Board
            </p>
            <div className="mt-6 border-t border-gray-200">
              {loading && <p className="py-6 text-sm text-gray-500">Loading feedback…</p>}
              {loadError && (
                <p className="py-6 text-sm text-gray-600">
                  {loadError}{" "}
                  <button
                    type="button"
                    onClick={loadFeedback}
                    className="underline underline-offset-4 hover:text-gray-900"
                  >
                    Try again
                  </button>
                </p>
              )}
              {!loading && !loadError && items.length === 0 && (
                <p className="py-6 text-sm text-gray-500">
                  No notes yet. Be the first to write one.
                </p>
              )}
              {!loading &&
                !loadError &&
                items.map((item) => (
                  <article key={item.id} className="border-b border-gray-200 py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-[17px] font-medium tracking-[-0.01em] text-gray-900">
                        {item.title}
                      </h2>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-gray-600">
                      {item.details}
                    </p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                      {item.name ? `${item.name} · ` : "Anonymous · "}
                      {formatDate(item.createdAt)}
                    </p>
                  </article>
                ))}
            </div>
          </div>

          <aside>
            <div className="border-t border-gray-200 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
                // Launch updates
              </p>
              <h2 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-gray-900">
                Get the new build notes
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
                A few short emails: the welcome note, what Windows owns on day two,
                and a safe cleanup check on day seven. Unsubscribe at any time.
              </p>
              <form onSubmit={signup} className="mt-6 border-t border-gray-200">
                <label className="block border-b border-gray-200 py-4" htmlFor="sa-email">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
                    Email
                  </span>
                  <input
                    id="sa-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="mt-2 w-full border-0 border-b border-gray-300 bg-transparent pb-2 text-[15px] text-gray-900 outline-none focus:border-gray-900"
                  />
                </label>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={signing}
                    className="rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
                  >
                    {signing ? "Saving…" : "Send me updates"}
                  </button>
                  {signupMessage && <p className="text-sm text-gray-600">{signupMessage}</p>}
                  {signupError && <p className="text-sm text-red-600">{signupError}</p>}
                </div>
              </form>
            </div>

            <div className="mt-12 border-t border-gray-200 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
                // More
              </p>
              <ul className="mt-4">
                <li className="border-b border-gray-200">
                  <Link
                    to="/projects/space-analyzer"
                    className="group flex items-center justify-between gap-4 py-4 text-[15px] font-medium text-gray-900 transition-colors hover:text-blue-600"
                  >
                    Space Analyzer download
                    <ArrowUpRight className="h-4 w-4 text-gray-400 transition-transform group-hover:-rotate-45 group-hover:text-gray-900" />
                  </Link>
                </li>
                <li className="border-b border-gray-200">
                  <a
                    href={`mailto:${COMPANY.email}?subject=Space%20Analyzer%20support`}
                    className="group flex items-center justify-between gap-4 py-4 text-[15px] font-medium text-gray-900 transition-colors hover:text-blue-600"
                  >
                    Email support
                    <ArrowUpRight className="h-4 w-4 text-gray-400 transition-transform group-hover:-rotate-45 group-hover:text-gray-900" />
                  </a>
                </li>
              </ul>
            </div>
          </aside>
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

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default SpaceAnalyzerFeedback;
