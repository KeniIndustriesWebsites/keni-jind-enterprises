import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Jind Enterprises for die casting machinery enquiries. Based in Jind, Haryana, India.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[#0f172a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#fda4af]">
            Contact
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Get in touch
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Reach out for product enquiries, technical questions, or quotation
            requests. We respond on email and phone during business hours.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="rounded border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-[#c8102e] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <h2 className="mt-4 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </h2>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 block font-display text-2xl font-bold text-slate-900 hover:text-[#c8102e] transition-colors"
                >
                  {site.email}
                </a>
                <p className="mt-2 text-sm text-slate-600">
                  Send your part drawings, alloy details, and target output for a
                  machine recommendation.
                </p>
              </div>

              <div className="rounded border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-[#c8102e] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <h2 className="mt-4 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </h2>
                <a
                  href={`tel:${site.phone.replace(/\s|-/g, "")}`}
                  className="mt-2 block font-display text-2xl font-bold text-slate-900 hover:text-[#c8102e] transition-colors"
                >
                  {site.phone}
                </a>
                <p className="mt-2 text-sm text-slate-600">
                  Available Monday – Saturday, 10:00 AM – 6:30 PM IST.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Office Address
                </h2>
                <address className="mt-3 not-italic text-base text-slate-900">
                  <strong className="font-display text-lg">
                    {site.legalName}
                  </strong>
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.city}, {site.address.state}{" "}
                  {site.address.pincode}
                  <br />
                  {site.address.country}
                </address>
                <dl className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">GSTIN</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {site.gstin}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Constitution</dt>
                    <dd className="font-semibold text-slate-900">Partnership</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Partners</dt>
                    <dd className="text-right font-semibold text-slate-900">
                      {site.partners.join(", ")}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded border border-[#c8102e]/30 bg-[#c8102e]/5 p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Before you write
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  To help us respond faster, please share the following with
                  your enquiry:
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-[#c8102e]">•</span>
                    Part name and a drawing or photo
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#c8102e]">•</span>
                    Alloy (aluminium, brass, zinc, magnesium)
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#c8102e]">•</span>
                    Approximate shot weight
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#c8102e]">•</span>
                    Production target (parts per day / month)
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#c8102e]">•</span>
                    Delivery location in India
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
