"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/FadeIn";
import { fbq } from "@/lib/pixel";
import { useEffect } from "react";
import Icon from "@/components/Icon";

const filters = [
  "All Industries",
  "E-shop",
  "Restaurant Website",
  "Storytelling Website",
  "Local Services",
  "Real Estate",
  "Hospitality Tech",
  "Yacht & Marine Tourism",
  "CRM & Admin Panels",
  "Enterprise Intranet",
  "SaaS Product",
];

const cases = [
  {
    slug: "gkonias",
    image: "/work/gkonias.webp",
    industry: "E-shop",
    tag: "E-shop · ERP",
    tagClass: "bg-primary-container text-white",
    title: "Gkonias: an E-shop for Professional Kitchens",
    problem:
      "A food service supplier in Lamia, in business since 1993, had a shop it had built on its own. It needed a professional store, linked to its SoftOne ERP, without losing the pages customers already find on Google.",
    solution:
      "A custom PrestaShop theme with prices before and after VAT, minimum order quantities and product picks that come straight from SoftOne.",
    result: "E-shop with ERP sync",
    stat1: { value: "ERP", label: "SoftOne Sync" },
    stat2: { value: "EL / EN", label: "Languages" },
    statColor: "text-primary",
  },
  {
    slug: "archontiko",
    image: "/work/archontiko.webp",
    industry: "Restaurant Website",
    tag: "Restaurant Website",
    tagClass: "bg-primary-container text-white",
    title: "Archontiko: a Steakhouse in Wood and Stone",
    problem:
      "A meat restaurant with two locations, Thermi in winter and Agia Paraskevi in Chalkidiki in summer, needed one site that shows the cuts and takes bookings for the right shop.",
    solution:
      "A bilingual site with a meat cabinet of 12 premium cuts, the full menu, a doneness slider and a booking form that goes straight to the chosen restaurant.",
    result: "Restaurant website",
    stat1: { value: "2", label: "Restaurants" },
    stat2: { value: "12", label: "Premium Cuts" },
    statColor: "text-primary",
  },
  {
    slug: "chalkidis-katharismoi",
    image: "/work/chalkidis-katharismoi.webp",
    industry: "Local Services",
    tag: "Local Services",
    tagClass: "bg-primary-container text-white",
    title: "Chalkidis Cleaning: Wipe the Window",
    problem:
      "A family cleaning crew with 30+ years of work in Thessaloniki had no website, so new customers could only find it by word of mouth.",
    solution:
      "A fast site where the visitor wipes a dirty window clean, compares before and after, and asks for a quote that goes straight to the owner.",
    result: "Local business website",
    stat1: { value: "30+", label: "Years in Business" },
    stat2: { value: "6", label: "Cleaning Services" },
    statColor: "text-primary",
  },
  {
    slug: "platterie-box",
    image: "/work/platterie-box.webp",
    industry: "Storytelling Website",
    tag: "Storytelling Website",
    tagClass: "bg-primary-container text-white",
    title: "The Platterie Box: a Deli Tells Its Story",
    problem:
      "A deli that works with small Greek producers wanted a site that shows the people, the pairings and the space, not just products.",
    solution:
      "A scroll-driven storytelling site in four chapters, from the mountain and the cellar to the platter, the menu and the space.",
    result: "Storytelling website",
    stat1: { value: "4", label: "Story Chapters" },
    stat2: { value: "8", label: "Cheeses Presented" },
    statColor: "text-primary",
  },
  {
    slug: "one-menoo",
    image: "/work/one-menoo.webp",
    industry: "Hospitality Tech",
    tag: "Hospitality Tech",
    tagClass: "bg-primary-container text-white",
    title: "OneMenoo: AI QR Menu Platform",
    problem:
      "Slow WordPress site with poor mobile performance couldn't support a modern AI-powered product or rank on Google.",
    solution:
      "Full rebuild in Next.js with custom architecture, optimised for Core Web Vitals and built to scale with the product.",
    result: "45,000+ QR scans",
    stat1: { value: "45k+", label: "QR Scans" },
    stat2: { value: "1,500+", label: "AI Messages" },
    statColor: "text-primary",
  },
  {
    slug: "akinita-fotiadis",
    image:
      "/work/akinita-fotiadis.webp",
    industry: "Real Estate",
    tag: "Real Estate",
    tagClass: "bg-secondary-container text-on-secondary-container",
    title: "Akinita Fotiadis: Real Estate Agency",
    problem:
      "WordPress site was lagging, poorly designed, and didn't reflect the brand identity, losing potential clients before they made contact.",
    solution:
      "Complete redesign in Webflow with a property listing system, responsive layout, and clear user-to-client conversion flow.",
    result: "Fully responsive",
    stat1: null,
    stat2: { value: "Webflow", label: "Platform" },
    statColor: "text-secondary",
  },
  {
    slug: "adonis-sail-yachts",
    image:
      "/work/adonis-sail-yachts.webp",
    industry: "Yacht & Marine Tourism",
    tag: "Yacht & Marine Tourism",
    tagClass: "bg-tertiary-container text-on-tertiary-container",
    title: "Adonis Sail Yachts: Charter Company",
    problem:
      "Old WordPress site had poor UX, no clear booking flow, and failed to communicate the quality of the sailing experience.",
    solution:
      "Rebuilt in Webflow with immersive design, streamlined enquiry flow, and mobile-first layout that matches the premium brand.",
    result: "Redesigned UX",
    stat1: null,
    stat2: { value: "Webflow", label: "Platform" },
    statColor: "text-tertiary",
  },
  {
    slug: "df-real-estate",
    image:
      "/work/df-real-estate.webp",
    industry: "Real Estate",
    tag: "Real Estate",
    tagClass: "bg-secondary-container text-on-secondary-container",
    title: "DF Real Estate: Property Listings Platform",
    problem:
      "The agency needed a fast, bilingual listings site built from the ground up, with SEO-ready property pages and a direct feed into the Spitogatos portal, without a page builder or a developer on call for every update.",
    solution:
      "Full custom build in Next.js on a Supabase backend, with per-listing SEO pages, auto-generated sitemaps, and a live Spitogatos XML feed integration.",
    result: "Custom Next.js build",
    stat1: { value: "Next.js", label: "Platform" },
    stat2: { value: "Supabase", label: "Backend" },
    statColor: "text-secondary",
  },
  {
    slug: "df-real-estate-crm",
    image:
      "/work/df-real-estate-crm.webp",
    industry: "CRM & Admin Panels",
    tag: "CRM & Admin Panels",
    tagClass: "bg-tertiary-container text-on-tertiary-container",
    title: "DF Real Estate: Custom CRM & Admin Panel",
    problem:
      "Beyond the public site, staff had no way to manage listings or track client inquiries themselves, every change meant calling a developer, with no secure place for client data to live.",
    solution:
      "A protected admin panel built from scratch on Supabase Auth and Row Level Security, full listing and photo management plus a private client pipeline visible only to staff. The first CRM built end to end.",
    result: "First custom CRM",
    stat1: { value: "Custom", label: "Built From Scratch" },
    stat2: { value: "Supabase", label: "Auth + RLS" },
    statColor: "text-secondary",
  },
  {
    slug: "starbulk-intranet",
    image: "/case-studies/starbulk-intranet.svg",
    industry: "Enterprise Intranet",
    tag: "Enterprise Intranet",
    tagClass: "bg-primary-container text-white",
    title: "Starbulk Intranet: SharePoint & SPFx Portal",
    problem:
      "A global shipping company needed one dependable, secure home for internal news, tools and resources, instead of information scattered across many places.",
    solution:
      "A modern company intranet on SharePoint, extended with custom SPFx web parts and built inside the Microsoft 365 setup the company already uses.",
    result: "Enterprise intranet",
    stat1: { value: "SPFx", label: "Custom Web Parts" },
    stat2: { value: "M365", label: "Secure by Design" },
    statColor: "text-primary",
  },
  {
    slug: "hoopstruct",
    image: "/case-studies/hoopstruct.png",
    imageFit: "contain" as const,
    industry: "SaaS Product",
    tag: "Our Own Product",
    tagClass: "bg-secondary-container text-on-secondary-container",
    title: "HoopStruct: Basketball Analytics Product",
    problem:
      "Coaches and analysts rarely get real advanced statistics from a box score, and the insight never reaches the players.",
    solution:
      "Our own product, built end to end: a website, desktop apps for Windows and macOS, and mobile apps for iOS and Android, on one shared cloud backend.",
    result: "Website + 4 apps",
    stat1: { value: "4", label: "Desktop & Mobile Apps" },
    stat2: { value: "In-house", label: "Our Own Product" },
    statColor: "text-secondary",
  },
];

export function CaseStudiesPage() {
  useEffect(() => {
    fbq("ViewContent", { content_name: "Case Studies Page" });
  }, []);
  const [activeFilter, setActiveFilter] = useState("All Industries");

  const filtered =
    activeFilter === "All Industries"
      ? cases
      : cases.filter((c) => c.industry === activeFilter);

  return (
    <>
      <section className="mx-auto mb-24 mt-12 max-w-container-max px-margin-mobile md:px-margin-desktop">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-surface-border bg-surface-container p-stack-lg md:p-20">
            <div className="relative z-10 max-w-3xl">
              <span className="mb-stack-md inline-block rounded-full border border-primary/20 bg-primary-container/10 px-3 py-1 font-label-sm text-label-sm uppercase tracking-wider text-primary">
                Our Portfolio
              </span>
              <h1 className="mb-stack-md font-display-lg text-display-lg leading-tight">
                Proving Value Through{" "}
                <span className="text-primary">Measurable Impact</span>
              </h1>
              <p className="font-body-lg text-body-lg text-text-secondary">
                We don&apos;t just build websites; we engineer growth engines.
                Selected projects, with what changed for each client.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto mb-12 max-w-container-max px-margin-mobile md:px-margin-desktop">
        <FadeIn className="flex flex-wrap items-center gap-stack-sm border-b border-surface-border pb-stack-md">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-6 py-2 font-label-md text-label-md transition-all ${
                activeFilter === filter
                  ? "bg-primary-container text-white"
                  : "border border-surface-border bg-surface-container text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </FadeIn>
      </section>

      <section className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        {filtered.length === 0 ? (
          <FadeIn>
            <div className="py-24 text-center text-text-secondary">
              No case studies found for this industry yet.
            </div>
          </FadeIn>
        ) : (
          <Stagger className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
            {filtered.map((c) => (
              <StaggerItem
                key={c.slug}
                className="case-study-card group relative flex flex-col overflow-hidden rounded-[16px] border border-surface-border bg-surface-card"
              >
                <div
                  className={`relative h-64 overflow-hidden md:h-80 ${
                    "imageFit" in c && c.imageFit === "contain" ? "bg-[#0b0c10]" : ""
                  }`}
                >
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface-card to-transparent" />
                  <Image
                    src={c.image}
                    alt={c.title}
                    width={700}
                    height={450}
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                      "imageFit" in c && c.imageFit === "contain" ? "object-contain" : "object-cover"
                    }`}
                  />
                  <div className="absolute top-6 left-6 z-20">
                    <span
                      className={`rounded-md px-3 py-1 font-label-sm text-label-sm uppercase ${c.tagClass}`}
                    >
                      {c.tag}
                    </span>
                  </div>
                </div>
                <div className="flex flex-grow flex-col p-stack-lg">
                  <h2 className="mb-stack-md font-headline-sm text-headline-sm text-text-primary">
                    {c.title}
                  </h2>
                  <div className="mb-stack-lg grid grid-cols-1 gap-stack-md border-y border-surface-border py-stack-md md:grid-cols-3">
                    <div>
                      <h4 className="mb-1 font-label-sm text-label-sm uppercase text-text-secondary">
                        Problem
                      </h4>
                      <p className="font-body-sm text-body-sm">{c.problem}</p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-label-sm text-label-sm uppercase text-text-secondary">
                        Solution
                      </h4>
                      <p className="font-body-sm text-body-sm">{c.solution}</p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-label-sm text-label-sm uppercase text-text-secondary">
                        Result
                      </h4>
                      <p className="font-body-sm text-lg font-bold text-secondary">
                        {c.result}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex gap-4">
                      {c.stat1 && (
                        <>
                          <div className="text-center">
                            <div
                              className={`font-headline-sm text-headline-sm font-bold ${c.statColor}`}
                            >
                              {c.stat1.value}
                            </div>
                            <div className="font-label-sm text-label-sm text-text-secondary">
                              {c.stat1.label}
                            </div>
                          </div>
                          <div className="w-px bg-surface-border" />
                        </>
                      )}
                      <div className="text-center">
                        <div
                          className={`font-headline-sm text-headline-sm font-bold ${c.statColor}`}
                        >
                          {c.stat2.value}
                        </div>
                        <div className="font-label-sm text-label-sm text-text-secondary">
                          {c.stat2.label}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/case-studies/${c.slug}/`}
                      className="flex items-center gap-2 font-label-md text-primary transition-transform hover:translate-x-2"
                    >
                      View Full Case
                      <Icon name="arrow_forward" className="text-[18px]" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </section>

      <section className="mx-auto mt-24 max-w-container-max px-margin-mobile md:px-margin-desktop">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-primary-container p-stack-lg text-center md:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-50" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="mb-stack-md font-headline-lg text-headline-lg text-white">
                Ready to write your own success story?
              </h2>
              <p className="mb-stack-lg font-body-lg text-body-lg text-white/80">
                Let&apos;s discuss how our data-driven approach can solve your
                unique business challenges.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/contact/"
                  className="rounded-xl bg-white px-8 py-4 font-label-md text-primary-container transition-all hover:shadow-xl"
                >
                  Start Your Project
                </Link>
                <Link
                  href="/book-a-call/"
                  className="rounded-xl border border-white/20 bg-primary-container px-8 py-4 font-label-md text-white transition-all hover:bg-white/10"
                >
                  Speak to a Strategist
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
