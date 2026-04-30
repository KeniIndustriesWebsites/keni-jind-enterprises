import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

const stats = [
  { value: "120T – 400T", label: "Tonnage Range" },
  { value: "15+", label: "Machine Models" },
  { value: "Pan-India", label: "Supply Coverage" },
  { value: "Since 2017", label: "Trusted Trader" },
];

const capabilities = [
  {
    title: "Cold Chamber Machines",
    description:
      "High-pressure cold chamber pressure die casting machines from 120T to 400T for aluminium alloys — automotive, home appliance, and industrial castings. RM80, RM120, RM250, RM400 models.",
  },
  {
    title: "Hot Chamber for Zinc",
    description:
      "120-ton hot chamber zinc die casting machines for automotive small parts, electronics housings, and metal pouring applications.",
  },
  {
    title: "Hydraulic & Used",
    description:
      "Hydraulic pressure machines (80–200T variable locking) and refurbished 120-ton machines — flexible options across new, semi-automatic, and pre-owned inventory.",
  },
];

export default function HomePage() {
  const featured = products.slice(0, 6);

  return (
    <>
      <section className="relative overflow-hidden bg-[#0f172a] text-white">
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,#c8102e_0%,transparent_40%),radial-gradient(circle_at_70%_80%,#475569_0%,transparent_50%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded border border-[#c8102e]/40 bg-[#c8102e]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#fda4af]">
              Die Casting Machinery — Trading
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Industrial die casting machines,{" "}
              <span className="text-[#c8102e]">delivered across India.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              {site.name} supplies hydraulic pressure die casting machines from
              120T to 400T — cold chamber, hot chamber for zinc, and refurbished
              units for automotive, home appliance, and general industrial
              manufacturing.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex h-12 items-center rounded bg-[#c8102e] px-6 text-sm font-semibold text-white hover:bg-[#a00d24] transition-colors"
              >
                View Products
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded border border-slate-700 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-slate-800 pt-10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              What we supply
            </h2>
            <p className="mt-4 text-base text-slate-600">
              A complete range of die casting machinery sourced for Indian
              foundries and component manufacturers.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {capabilities.map((c) => (
              <div
                key={c.title}
                className="rounded border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Featured machines
              </h2>
              <p className="mt-4 text-base text-slate-600">
                A selection from our catalogue — RM-series automatic, hydraulic,
                and used pressure die casting machines from 120T to 400T.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex h-10 items-center rounded border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
            >
              View all products →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f172a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Need a quote or technical guidance?
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Reach out with your part requirements, alloy, and target output —
                we will help you size the right machine.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center rounded bg-[#c8102e] px-6 text-sm font-semibold text-white hover:bg-[#a00d24] transition-colors"
            >
              Contact Jind Enterprises
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
