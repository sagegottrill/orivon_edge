import { Link } from "react-router-dom";
import SiteNav from "../components/SiteNav";
import { COMPANY } from "../lib/company";

/**
 * Account and data deletion page.
 *
 * This is the web resource Google Play requires for an app that lets people
 * create an account (VisaPaper). Play's Data deletion field points here, so the
 * page must stay reachable without a login and without the app installed.
 *
 * Every figure on this page — 2 working days, 30 days, 12 months — is the same
 * one published in VisaPaper's privacy policy and on
 * visapaper.com/delete-account. If one changes, all four change together.
 */

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-12 mb-3 text-2xl font-medium text-white">{children}</h2>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 text-gray-400 leading-relaxed">{children}</p>
);

const UL = ({ children }: { children: React.ReactNode }) => (
  <ul className="mb-4 space-y-2 text-gray-400 leading-relaxed list-disc pl-6">
    {children}
  </ul>
);

const OL = ({ children }: { children: React.ReactNode }) => (
  <ol className="mb-4 space-y-3 text-gray-400 leading-relaxed list-decimal pl-6">
    {children}
  </ol>
);

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
  >
    {children}
  </a>
);

const Support = ({ children }: { children: React.ReactNode }) => (
  <strong className="text-white">{children}</strong>
);

const AccountDeletion = () => {
  const deleteHref = "mailto:visa@visapaper.com?subject=Delete%20my%20account";
  const visaPhone = "+234 916 700 2222";
  const visaPhoneHref = "+2349167002222";

  return (
    <div className="min-h-screen bg-black pt-16 text-white">
      <SiteNav variant="dark" />

      <main className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
          Your data
        </p>
        <h1 className="text-[clamp(1.8rem,3.6vw,2.6rem)] md:text-[clamp(2.1rem,4.6vw,3.4rem)] font-medium mb-4">
          Delete your account and data
        </h1>
        <p className="text-gray-500 mb-10">Last updated: 5 December 2026 · Version 1.0</p>

        <P>
          This page is the deletion route for the VisaPaper app on Google Play and the
          Apple App Store, and for visapaper.com. The apps are published by{" "}
          <Support>{COMPANY.legalName}</Support> (RC {COMPANY.rcNumber}) on behalf of Visa
          Paper Travels, Lagos, which provides the service. You do not need the app, your
          password or an account sign-in to use this page.
        </P>

        <H2>How to ask</H2>
        <OL>
          <li>
            Email <A href={deleteHref}>visa@visapaper.com</A> with the subject{" "}
            <Support>Delete my account</Support>.
          </li>
          <li>
            Send it from the email address on the account. If you added a phone number to
            the account, give it in the message — that is how we confirm the account is
            yours.
          </li>
          <li>
            Say whether you want the whole account closed or only some of your data
            removed. Both are covered below.
          </li>
          <li>
            If you have an application reference, include it. It saves us a search.
          </li>
        </OL>
        <P>
          We reply within <Support>2 working days</Support> to confirm we have the request,
          and the deletion is finished within <Support>30 days</Support>. Nothing is
          charged for it. If we are not sure the request is yours, we ask one more question
          about the account rather than asking you to send documents.
        </P>
        <P>
          <Support>No access to that email?</Support> Call or send a WhatsApp message to{" "}
          <A href={`tel:${visaPhoneHref}`}>{visaPhone}</A>. Requests by phone are recorded
          and handled on the same timetable.
        </P>

        <H2>Delete some data and keep the account</H2>
        <P>
          Send the same email with the subject <Support>Delete my data</Support> and say
          what should go — your uploaded documents, your phone number, one particular
          application, or your chat history. We remove it within 30 days and the account
          stays usable.
        </P>

        <H2>What is deleted</H2>
        <UL>
          <li>
            <Support>Your account</Support> — full name, email address, phone number and
            password. The password is held only as a hash and is removed with the account.
          </li>
          <li>
            <Support>Your wallet ledger</Support> — the record of top-ups, spending, refunds
            and referral credit on the account.
          </li>
          <li>
            <Support>Applications you started but never submitted</Support>, and the
            documents attached to them.
          </li>
          <li>
            <Support>Passport pages and passport photographs</Support> for applications that
            are closed.
          </li>
          <li>
            <Support>Enquiries and chat messages</Support> you sent us through the site or
            the app.
          </li>
        </UL>
        <P>
          Deleting the app from your phone does not delete the account. The account sits on
          our servers until you ask us to remove it.
        </P>

        <H2>What is kept, and for how long</H2>
        <P>
          Some records cannot be deleted on request, and we would rather say so than
          surprise you later.
        </P>
        <UL>
          <li>
            <Support>
              An application already filed with an embassy, consulate or visa centre belongs
              to that authority.
            </Support>{" "}
            We cannot recall it. We keep the record of it, and the documents attached to it,
            so we can answer the mission, handle a refund or defend a dispute — for up to{" "}
            <Support>12 months after the file closes</Support>. Then it is deleted.
          </li>
          <li>
            <Support>Payment records</Support> — reference, amount, date and status — are
            kept for as long as Nigerian tax and accounting law requires, and no longer.
          </li>
          <li>
            <Support>What we never hold:</Support> card numbers, CVV codes or bank passwords.
            Payments are taken by Squad, the payment provider; we receive only the payment
            reference, the amount and the status.
          </li>
        </UL>

        <H2>Credit in your wallet</H2>
        <P>
          Credit in the wallet can only be spent on VisaPaper services. It cannot be
          withdrawn or paid out to a bank. If you have a balance when you ask us to close the
          account, say so in the email and ask us for the current balance — closing the
          account ends your access to that credit.
        </P>

        <H2>If you are a team member</H2>
        <P>
          Console logins belong to VisaPaper staff, not to applicants. The account owner
          removes a login from the Team tab of the console, or emails us and we remove it.
        </P>

        <H2>Not covered by this page</H2>
        <UL>
          <li>
            <Support>Marketing email</Support> — use the unsubscribe link in the message, or
            write to us and we will stop it.
          </li>
          <li>
            <Support>Data held by an embassy or visa centre</Support> — that authority
            controls its own file; ask the mission directly.
          </li>
          <li>
            <Support>Refunds and payment disputes</Support> — handled under VisaPaper's{" "}
            <A href="https://www.visapaper.com/terms">Terms &amp; Conditions</A>.
          </li>
        </UL>

        <H2>Contact</H2>
        <div className="rounded-3xl bg-white/5 border border-white/10 p-6 text-gray-400">
          <p className="mb-3">
            <Support>Visa Paper Travels</Support>, Lagos — provides the VisaPaper service.
            <br />
            <Support>{COMPANY.legalName}</Support>, RC {COMPANY.rcNumber} — publishes the
            VisaPaper apps on Google Play and the Apple App Store.
            <br />
            {COMPANY.address}
          </p>
          <p className="mb-1">
            Account and data requests: <A href={deleteHref}>visa@visapaper.com</A>
          </p>
          <p className="mb-1">
            Phone and WhatsApp: <A href={`tel:${visaPhoneHref}`}>{visaPhone}</A>
          </p>
          <p>
            Publisher enquiries: <A href={`mailto:${COMPANY.email}`}>{COMPANY.email}</A>
          </p>
        </div>
        <P>
          If you are not satisfied with our answer you may complain to the Nigeria Data
          Protection Commission at <A href="https://ndpc.gov.ng">ndpc.gov.ng</A>.
        </P>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap gap-6 text-sm">
          <Link
            to="/privacy"
            className="text-white/55 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            Privacy policy
          </Link>
          <Link
            to="/company"
            className="text-white/55 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            Company information
          </Link>
          <Link
            to="/contact"
            className="text-white/55 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            Contact &amp; support
          </Link>
          <Link to="/" className="text-white/35 transition-colors hover:text-white">
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
};

export default AccountDeletion;
