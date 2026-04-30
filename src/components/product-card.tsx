import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded border border-slate-200 bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="product-image-placeholder absolute inset-0 flex items-center justify-center">
            <span className="rounded bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-wider text-slate-600">
              Image coming soon
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center rounded bg-[#0f172a] px-2 py-1 text-xs font-semibold text-white">
          {product.tonnage}
        </span>
        {product.model ? (
          <span className="absolute right-3 top-3 inline-flex items-center rounded bg-white px-2 py-1 text-xs font-semibold text-slate-900 shadow-sm">
            {product.model}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#c8102e]">
          {product.category}
        </span>
        <h3 className="mt-2 font-display text-lg font-bold leading-tight text-slate-900">
          {product.name}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm text-slate-600">
          {product.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {product.applications.slice(0, 3).map((app) => (
            <span
              key={app}
              className="inline-flex rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
            >
              {app}
            </span>
          ))}
        </div>
        {product.price ? (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Indicative Price
            </span>
            <p className="font-display text-base font-bold text-slate-900">
              {product.price}
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
