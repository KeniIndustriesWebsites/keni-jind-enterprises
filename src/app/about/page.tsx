import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Jind Enterprises is a Haryana-based partnership firm trading in die casting machinery, founded by Parveen Kumar and Kapil Dev. Registered under GSTIN 06AAJFJ9135A1ZK since 2017.",
};

const values = [
  {
    title: "Application-First",
    body: "We start from your part geometry and output target — not from a catalogue page. The right machine for door handles is not the right machine for transformer casings.",
  },
  {
    title: "Range of Tonnages",
    body: "From 88T faucet machines to 1600T transformer machines, we cover the full tonnage spectrum used by Indian foundries and component manufacturers.",
  },
  {
    title: "Trader Expertise",
    body: "Years of trading experience across cold chamber, hot chamber, brass gravity, and peripheral casting equipment for diverse industries.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[#0f172a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#fda4af]">
            About
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            About Jind Enterprises
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-300">
            A Haryana-based partnership firm trading in die casting machinery —
            connecting Indian manufacturers with the right cold chamber, hot
            chamber, hydraulic, and used pressure die casting equipment for
            their production needs.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl font-bold tracking-tight">
                Who we are
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700">
                <p>
                  {site.legalName} is a partnership firm registered in Jind,
                  Haryana, founded by{" "}
                  <strong>{site.partners.join(" and ")}</strong>. Since our
                  registration in July 2017, we have been engaged in the trading
                  of die casting machinery — supplying high-pressure cold
                  chamber, hot chamber, and brass gravity casting machines to
                  manufacturers across India.
                </p>
                <p>
                  Our catalogue covers the working range used by Indian
                  industry — from 120-ton automatic and hydraulic machines for
                  small precision aluminium and zinc parts, up to 400-ton
                  cold-chamber RM-series machines (RM80, RM120, RM250, RM400)
                  for heavier industrial castings.
                </p>
                <p>
                  We work with automotive component makers, home-appliance
                  manufacturers, electronics housing producers, and general
                  industrial foundries — helping each of them choose machines
                  that match their alloy, shot weight, and production volume.
                  Both new and refurbished options are available.
                </p>
              </div>
            </div>

            <aside className="lg:pl-6">
              <div className="rounded border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Business Snapshot
                </h3>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-slate-500">Legal Name</dt>
                    <dd className="font-semibold text-slate-900">
                      {site.legalName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Constitution</dt>
                    <dd className="font-semibold text-slate-900">Partnership</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Partners</dt>
                    <dd className="font-semibold text-slate-900">
                      {site.partners.join(", ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">GSTIN</dt>
                    <dd className="font-mono text-xs font-semibold text-slate-900">
                      {site.gstin}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Registered Since</dt>
                    <dd className="font-semibold text-slate-900">
                      01 July 2017
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Principal Place</dt>
                    <dd className="font-semibold text-slate-900">
                      {site.address.line1}, {site.address.city},{" "}
                      {site.address.state} {site.address.pincode}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            How we work
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded border border-slate-200 bg-white p-6"
              >
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f172a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Tell us what you want to cast.
              </h2>
              <p className="mt-3 text-base text-slate-300">
                We will recommend a tonnage and machine type for your part.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center rounded bg-[#c8102e] px-6 text-sm font-semibold text-white hover:bg-[#a00d24] transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
