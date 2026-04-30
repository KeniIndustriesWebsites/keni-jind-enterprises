import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { products, productCategories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse the complete range of die casting machines supplied by Jind Enterprises — cold chamber, hot chamber, and brass gravity machines from 88T to 1600T.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[#0f172a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#fda4af]">
            Catalogue
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Die Casting Machines
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Cold chamber, hot chamber, hydraulic, and used pressure die casting
            machines from 120T to 400T — RM80, RM120, RM250, RM400 series for
            Indian manufacturing applications.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {productCategories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center rounded border border-slate-700 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <div className="mt-12 rounded border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Looking for a specific tonnage or model?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              We supply additional configurations on request — auto ladlers, auto
              sprayers, auto extractors, PLC panels, safety shutters, and
              accumulator upgrades. Reach out with your part details.
            </p>
            <a
              href="/contact"
              className="mt-4 inline-flex h-10 items-center rounded bg-[#c8102e] px-5 text-sm font-semibold text-white hover:bg-[#a00d24] transition-colors"
            >
              Enquire now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
