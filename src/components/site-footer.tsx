import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-[#0f172a] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded bg-white p-1">
                <Image
                  src="/jindenterprise.png"
                  alt={`${site.name} logo`}
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {site.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Trading of die casting machinery — cold chamber, hot chamber,
              hydraulic, and used pressure die casting machines for the Indian
              manufacturing industry.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              GSTIN: {site.gstin}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block text-slate-400">Address</span>
                <span className="text-slate-200">
                  {site.address.line1}, {site.address.city},{" "}
                  {site.address.state} {site.address.pincode}
                </span>
              </li>
              <li>
                <span className="block text-slate-400">Email</span>
                <a
                  href={`mailto:${site.email}`}
                  className="text-slate-200 hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <span className="block text-slate-400">Phone</span>
                <a
                  href={`tel:${site.phone.replace(/\s|-/g, "")}`}
                  className="text-slate-200 hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
