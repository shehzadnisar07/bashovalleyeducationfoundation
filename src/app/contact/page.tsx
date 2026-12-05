import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Basho Valley Education Foundation (BVEF) regarding school sponsorships, donations, and education partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-spruce-900 text-surface-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="type-label text-saffron-100">
            Get in Touch
          </p>
          <h1 className="type-hero mt-2 text-surface-white">
            Contact <em className="italic">{siteConfig.shortName}</em>
          </h1>
          <p className="type-body mt-4 max-w-[65ch] text-surface-white/85">
            Reach out to learn more about sponsoring a Three-Teacher Team,
            equipping a digital classroom, or partnering with our Trust in Basho
            Valley.
          </p>
        </div>
      </section>

      <section className="bg-surface-mist">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-3">
            <Suspense
              fallback={
                <div className="rounded-xl border border-border-subtle bg-surface-white p-8 text-sm text-slate-500">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-xl border border-border-subtle bg-surface-white p-6 shadow-xs sm:p-8">
              <h2 className="type-subsection text-spruce-950">
                Foundation Details
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="type-label text-slate-500">
                    Organization
                  </dt>
                  <dd className="mt-1 font-semibold text-spruce-950">
                    {siteConfig.name}
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-slate-500">
                    Chief Executive Officer
                  </dt>
                  <dd className="mt-1 font-semibold text-spruce-950">
                    {siteConfig.ceo.name}
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-slate-500">
                    CEO Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${siteConfig.ceo.email}`}
                      className="inline-flex min-h-[44px] items-center break-words font-medium text-spruce-900 underline decoration-saffron-600/60 underline-offset-4 hover:text-saffron-700"
                    >
                      {siteConfig.ceo.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-slate-500">
                    Foundation Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex min-h-[44px] items-center break-words font-medium text-spruce-900 underline decoration-saffron-600/60 underline-offset-4 hover:text-saffron-700"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-slate-500">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-1 font-medium text-text-body">
                    <a
                      href="tel:+923417888621"
                      className="inline-flex min-h-[44px] items-center hover:text-spruce-900"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-slate-500">
                    Location
                  </dt>
                  <dd className="mt-1 text-text-body">
                    {siteConfig.contact.address}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
