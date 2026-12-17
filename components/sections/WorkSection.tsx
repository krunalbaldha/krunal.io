'use client'

import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';

const productTags = [
  { name: 'Vepaar', type: 'Product' },
  { name: 'DateDish', type: 'Project' },
  { name: 'Pagemaker', type: 'Product' },
  { name: 'Accreglab', type: 'Project' },
  { name: 'Nexthire', type: 'Product' },
  { name: 'Dimboo', type: 'Project' },
  { name: 'Webmine', type: 'Product' },
  { name: 'eaaasy.de', type: 'Project' },
  { name: 'D2Cguru', type: 'Product' },
  { name: 'Livvy', type: 'Project' },
  { name: 'Literaliga', type: 'Project' },
  { name: 'Ride & Stride', type: 'Project' },
  { name: 'Gothammed', type: 'Project' },
  { name: 'ABC', type: 'Project' },
] as const;

const liquifyHighlights = [
  'Website & Mobile App UI/UX',
  'User & Market Research',
  'RBI · IT Act · DPDP Compliance',
  'AI-Accelerated Workflows',
] as const;

const liquifyPoints = [
  'Drove end-to-end product initiatives across the SDLC from ideation and requirements to release.',
  "Improved the UI/UX of Liquify's website and mobile application for simpler, smoother user journeys.",
  'Conducted user and market research to uncover pain points, track industry trends, and guide product decisions.',
  'Ensured product compliance with RBI guidelines, the Information Technology Act, 2000, and the DPDP Act.',
  'Collaborated with design and engineering teams to build, validate, and ship software and website features.',
  'Leveraged AI tools to accelerate research, product documentation, and day-to-day execution.',
] as const;

const apmPoints = [
  'Led feature execution from ideation to launch across multiple SaaS products.',
  'Conducted user and market research to improve prioritization and product decisions.',
  'Collaborated closely with design, engineering, and QA teams to deliver high-impact experiences.',
  'Managed sprint planning, backlog grooming, and Agile workflows for faster execution.',
  'Improved release quality through structured QA validation and automation support.',
] as const;

const secondaryRoles = [
  {
    period: 'Jan 2023 — Oct 2023',
    title: 'Placement & Training Coordinator',
    company: 'LJ University · Volunteer',
    summary:
      'Managed placement operations and coordination workflows for 500+ students while improving communication efficiency and operational execution.',
    points: [
      'Improved placement workflow efficiency by 35%.',
      'Coordinated scheduling, communication, and recruiter operations.',
      'Increased participation through streamlined event execution.',
    ],
  },
  {
    period: 'Jan 2021 — Jun 2022',
    title: 'Software Engineer (Python Developer)',
    company: 'Identiq InfoTech',
    summary:
      'Built and optimized Python-based backend services and REST APIs for enterprise applications, establishing a strong foundation in software architecture, SQL performance, and SDLC delivery.',
    points: [
      'Developed and maintained Python backend services and REST APIs for enterprise applications.',
      'Optimized SQL queries and backend modules, reducing API response time by 25% while improving scalability.',
      'Diagnosed production issues through debugging and root cause analysis alongside Product and QA teams.',
      'Promoted from Intern to Software Engineer within six months based on performance, technical contribution, and ownership.',
    ],
  },
] as const;

function ResponsibilityList({ points }: { points: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {points.map((point) => (
        <li key={point} className="group flex items-start gap-3 transition-all hover:translate-x-1">
          <span className="mt-[3px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#eef2ff] shadow-sm ring-1 ring-[#e0e7ff] transition-colors group-hover:bg-[#e0e7ff] group-hover:ring-[#c7d2fe]">
            <svg className="h-[11px] w-[11px] text-[#5b75da]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <p className="text-[13.5px] leading-[1.65] text-[#47536d]">{point}</p>
        </li>
      ))}
    </ul>
  );
}

// Project showcase details are hidden in current version.

// Each pill is ~96 px wide + 8 px gap → 5 visible = 5 * (96 + 8) - 8 = 512 px
const VISIBLE = 5;
const PILL_W = 96; // px per pill (fixed width)
const GAP = 8;  // px gap
const TRACK_W = VISIBLE * PILL_W + (VISIBLE - 1) * GAP; // 512 px

export default function WorkSection() {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const syncBtns = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    syncBtns();
    el.addEventListener('scroll', syncBtns, { passive: true });
    return () => el.removeEventListener('scroll', syncBtns);
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const step = VISIBLE * (PILL_W + GAP);
    sliderRef.current?.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  };

  return (
    <section id="work" aria-labelledby="work-heading" className="section-anchor pt-3 pb-3 sm:pt-4 sm:pb-4 lg:pt-6 lg:pb-6 px-4 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1200px]">

        {/* ── Heading ── */}
        <div className="mb-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#6f8cff] sm:text-[13px]">
            Work Experience
          </p>
          <h2 id="work-heading" className="mt-3 max-w-[760px] text-[30px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#18233f] sm:text-[36px] md:text-[42px]">
            Shipping products across product, operations, and engineering.
          </h2>
        </div>

        {/* ── Current Role: Liquify ── */}
        <div className="mb-5 rounded-[28px] p-6 glass-card-strong sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.15fr] lg:gap-8">
            <div>
              {/* Header row */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="inline-flex rounded-full px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5b75da] glass-badge">
                    Sep 2026 — Present
                  </div>
                  <h3 className="mt-4 text-[26px] font-semibold tracking-[-0.03em] text-[#1c2438] sm:text-[28px]">
                    Associate Product Manager
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[#405172]">Liquify</p>
                </div>
                <div className="inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-[#4a5d8f] glass-badge">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  Current Role
                </div>
              </div>

              <p className="mt-5 text-[15px] leading-[1.85] text-[#586177]">
                Driving end-to-end product initiatives across Liquify&apos;s website, mobile application, and enterprise workflows combining user and market research, UI/UX improvements, regulatory compliance, and AI-assisted product execution.
              </p>

              {/* Google Play App Proof Strip */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-white/80 bg-white/65 px-4 py-3 shadow-[0_4px_16px_rgba(99,102,241,0.06)]">
                <div className="flex items-center gap-3 min-w-0">
                  <Image
                    src="/images/liquify-icon.png"
                    alt="Liquify Android app icon"
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 rounded-[12px] object-cover shadow-sm"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[14px] font-semibold text-[#1c2438]">Liquify</p>
                      <span className="rounded-full bg-[#eef2ff] px-2 py-0.5 text-[11px] font-semibold text-[#5b75da]">
                        Google Play
                      </span>
                    </div>
                    <p className="truncate text-[12px] text-[#586177]">
                      Sumanju Technologies Private Limited
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1.5 text-[12px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  50K+ Downloads
                </div>
              </div>

              {/* Key focus areas */}
              <div className="mt-5 flex flex-wrap gap-2">
                {liquifyHighlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-indigo-200/80 bg-white/80 px-3 py-1.5 text-[12px] font-semibold text-[#475896] shadow-[0_2px_10px_rgba(99,102,241,0.08)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:border-l lg:border-[#c8d4ff]/50 lg:pl-8">
              <h4 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-[#7c8aa3]">
                Core Responsibilities
              </h4>
              <ResponsibilityList points={liquifyPoints} />
            </div>
          </div>
        </div>

        {/* ── Two-column grid ── */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* ══ Left: 7Span card ══ */}
          <div className="rounded-[28px] p-6 glass-card-strong sm:p-7 lg:p-8">

            {/* Header row */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex rounded-full px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5b75da] glass-badge">
                  Jan 2024 — Aug 2026
                </div>
                <h3 className="mt-4 text-[26px] font-semibold tracking-[-0.03em] text-[#1c2438] sm:text-[28px]">
                  Associate Product Manager
                </h3>
                <p className="mt-1 text-[15px] font-medium text-[#405172]">7Span</p>
              </div>
              <div className="inline-flex w-fit items-center rounded-full px-4 py-2 text-[13px] font-medium text-[#4a5d8f] glass-badge">
                Previous Role
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-[1.85] text-[#586177]">
              Leading product execution across SaaS platforms including Vepaar, Pagemaker, Nexthire, and Webmine, driving initiatives from discovery to delivery through research, collaboration, and Agile execution.
            </p>

            {/* ── Slider ── */}
            <div className="mt-5">
              {/* Legend */}
              <div className="mb-3 flex items-center gap-5">
                <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#586177]">
                  <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" />
                  Product
                </span>
                <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#586177]">
                  <span className="inline-block h-2 w-2 rounded-full bg-teal-500" />
                  Project
                </span>
              </div>

              {/* Arrow + Track row */}
              <div className="flex items-center gap-2">

                {/* Left arrow */}
                <button
                  type="button"
                  onClick={() => scroll('left')}
                  disabled={!canLeft}
                  aria-label="Scroll left"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200
                    ${canLeft
                      ? 'border-indigo-200 bg-white text-indigo-600 shadow-sm hover:shadow-md hover:scale-[1.02]'
                      : 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                    }`}
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M8.5 10.5L4.5 6.5l4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {/* Scrollable track — up to 5 pills visible */}
                <div className="relative min-w-0 flex-1 overflow-hidden" style={{ maxWidth: TRACK_W }}>
                  {/* Left fade */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 transition-opacity duration-200"
                    style={{
                      background: 'linear-gradient(to right, rgba(255,255,255,0.9), transparent)',
                      opacity: canLeft ? 1 : 0,
                    }}
                  />
                  {/* Right fade */}
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 transition-opacity duration-200"
                    style={{
                      background: 'linear-gradient(to left, rgba(255,255,255,0.9), transparent)',
                      opacity: canRight ? 1 : 0,
                    }}
                  />

                  {/* Scrollable inner */}
                  <div
                    ref={sliderRef}
                    className="flex gap-2 overflow-x-auto py-2 -my-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {productTags.map((item) => (
                      <span
                        key={item.name}
                        title={`${item.name} (${item.type})`}
                        style={{ width: PILL_W, minWidth: PILL_W }}
                        className={`shrink-0 flex items-center justify-center gap-1 rounded-full py-1.5
                          text-[12px] font-semibold transition-all duration-200 hover:scale-[1.02] hover:shadow-md border
                          ${item.type === 'Product'
                            ? 'border-indigo-200 bg-white text-indigo-600 shadow-[0_2px_10px_rgba(99,102,241,0.12)]'
                            : 'border-teal-200  bg-white text-teal-600  shadow-[0_2px_10px_rgba(20,184,166,0.12)]'
                          }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full
                            ${item.type === 'Product' ? 'bg-indigo-400' : 'bg-teal-400'}`}
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right arrow */}
                <button
                  type="button"
                  onClick={() => scroll('right')}
                  disabled={!canRight}
                  aria-label="Scroll right"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200
                    ${canRight
                      ? 'border-indigo-200 bg-white text-indigo-600 shadow-sm hover:shadow-md hover:scale-[1.02]'
                      : 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                    }`}
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M4.5 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* General APM Responsibilities */}
            <div className="mt-7">
              <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[#7c8aa3] mb-3">
                Core Responsibilities
              </h4>
              <ResponsibilityList points={apmPoints} />
            </div>
          </div>

          {/* ══ Right: Other roles ══ */}
          <div className="flex flex-col gap-5">
            {secondaryRoles.map((role) => (
              <div key={`${role.title}-${role.company}`} className="rounded-[28px] p-6 glass-card sm:p-7">
                <div className="inline-flex rounded-full px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5b75da] glass-badge">
                  {role.period}
                </div>
                <h3 className="mt-4 text-[22px] font-semibold leading-[1.25] tracking-[-0.03em] text-[#1c2438]">
                  {role.title}
                </h3>
                <p className="mt-1 text-[14px] font-medium text-[#31415f]">{role.company}</p>
                <p className="mt-4 text-[14px] leading-[1.85] text-[#586177]">
                  {role.summary}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {role.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[14px] leading-[1.7] text-[#586177]">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#6f8cff]/70" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
