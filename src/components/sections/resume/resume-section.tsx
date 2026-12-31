import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Printer } from 'lucide-react';
import { EXTERNAL_LINK_PROPS, PROJECT_LINKS, SITE_LINKS } from '@/src/data/links';
import { RESUME_DATA } from '@/src/data/resumeData';
import { copyTextSafely } from '@/src/utils/resumeHelpers';

interface ResumeSectionProps {
  variant?: 'section' | 'page';
}

export function ResumeSection({ variant = 'section' }: ResumeSectionProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyTextSafely(
      RESUME_DATA.header.email,
      typeof navigator !== 'undefined' ? navigator.clipboard : undefined
    );

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    if (ok) {
      setCopyFailed(false);
      setCopied(true);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } else {
      setCopied(false);
      setCopyFailed(true);
      timerRef.current = window.setTimeout(() => setCopyFailed(false), 2600);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const HeadingTag = variant === 'page' ? 'h1' : 'h2';

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className={`resume-print-root bg-[#f5f5f5] text-[#111111] font-sans ${
        variant === 'section'
          ? 'py-20 md:py-28 border-b border-[#111111]/12'
          : 'pt-6 pb-20'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Top editorial CV header */}
        <header className="pb-10 md:pb-12 border-b border-[#111111]/15">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0022ff] mb-3">
                Curriculum Vitae · QA Engineering
              </p>
              <HeadingTag
                id="resume-heading"
                className="font-display font-bold text-[#111111] tracking-[-0.03em] leading-[1.02] text-3xl sm:text-5xl md:text-[52px]"
                style={{ textWrap: 'balance' }}
              >
                {RESUME_DATA.header.fullName}
              </HeadingTag>

              {/* Contact & external links line (unboxed editorial metadata) */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#686868]">
                <span className="text-[#111111] font-medium">{RESUME_DATA.header.roleTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{RESUME_DATA.header.location}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={RESUME_DATA.header.phoneHref}
                  className="tabular-nums hover:text-[#0022ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm"
                >
                  {RESUME_DATA.header.phone}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={RESUME_DATA.header.emailHref}
                  className="text-[#111111] underline decoration-[#111111]/25 underline-offset-4 hover:text-[#0022ff] hover:decoration-[#0022ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm"
                >
                  {RESUME_DATA.header.email}
                </a>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={SITE_LINKS.linkedin.href}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-1 font-medium text-[#111111] hover:text-[#0022ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm"
                >
                  <span>{SITE_LINKS.linkedin.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.github.href}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-1 font-medium text-[#111111] hover:text-[#0022ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm"
                >
                  <span>{SITE_LINKS.github.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Print / Copy actions */}
            <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#111111] text-[#f5f5f5] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#0022ff] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f5f5]"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied to clipboard' : 'Copy email address rayyanrao007@gmail.com'}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md border text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f5f5] ${
                  copied
                    ? 'border-[#0022ff] bg-[#0022ff]/8 text-[#0022ff]'
                    : 'border-[#111111]/18 bg-white/75 text-[#111111] hover:border-[#0022ff] hover:text-[#0022ff]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copyFailed ? 'Copy failed' : 'Copy email'}</span>
                  </>
                )}
              </button>

              <span className="sr-only" aria-live="polite">
                {copied
                  ? 'Email address rayyanrao007@gmail.com copied to clipboard.'
                  : copyFailed
                  ? 'Unable to copy email automatically.'
                  : ''}
              </span>
            </div>
          </div>
        </header>

        {/* 01 · Objective */}
        <div className="resume-print-block grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 md:py-11 border-b border-[#111111]/12">
          <div className="md:col-span-3 flex items-baseline gap-2.5">
            <span className="font-display font-bold text-xs text-[#0022ff] tabular-nums">01</span>
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#111111]">
              Objective
            </h3>
          </div>
          <div className="md:col-span-9">
            <p className="text-[15px] md:text-base leading-[1.68] text-[#111111]/90 max-w-[68ch]">
              {RESUME_DATA.objective}
            </p>
          </div>
        </div>

        {/* 02 · Experience */}
        <div className="resume-print-block grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 md:py-11 border-b border-[#111111]/12">
          <div className="md:col-span-3 flex items-baseline gap-2.5">
            <span className="font-display font-bold text-xs text-[#0022ff] tabular-nums">02</span>
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#111111]">
              Experience
            </h3>
          </div>
          <div className="md:col-span-9 divide-y divide-[#111111]/10">
            {RESUME_DATA.experience.map((item, idx) => (
              <article
                key={item.id}
                className={`${idx === 0 ? 'pb-8' : 'pt-8'}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h4 className="font-display font-bold text-lg md:text-xl text-[#111111] tracking-[-0.02em]">
                      {item.role}
                      <span className="font-sans font-normal text-[#686868]"> — </span>
                      <span className="text-[#0022ff] font-semibold">{item.company}</span>
                    </h4>
                    <p className="text-sm text-[#686868] mt-1">{item.location}</p>
                  </div>

                  <p className="inline-flex items-center gap-2 text-sm text-[#111111] font-medium tabular-nums shrink-0 whitespace-nowrap">
                    {item.isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#4ade80] shrink-0"
                        title="Current role"
                      />
                    ) : null}
                    <span>{item.period}</span>
                  </p>
                </div>

                <ul className="mt-4 space-y-2.5 text-[14.5px] md:text-[15px] leading-[1.6] text-[#111111]/88 list-disc pl-5 marker:text-[#0022ff]/70">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                {item.projectLinks && item.projectLinks.length > 0 ? (
                  <div className="mt-5 pt-4 border-t border-[#111111]/8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#686868]">
                      Live Products
                    </span>
                    {item.projectLinks.map((project) => (
                      <a
                        key={project.id}
                        href={project.href}
                        {...EXTERNAL_LINK_PROPS}
                        className="inline-flex items-center gap-1 font-medium text-[#111111] underline decoration-[#0022ff]/35 underline-offset-4 hover:text-[#0022ff] hover:decoration-[#0022ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm"
                      >
                        <span>{project.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>

        {/* 03 · Education */}
        <div className="resume-print-block grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 md:py-11 border-b border-[#111111]/12">
          <div className="md:col-span-3 flex items-baseline gap-2.5">
            <span className="font-display font-bold text-xs text-[#0022ff] tabular-nums">03</span>
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#111111]">
              Education
            </h3>
          </div>
          <div className="md:col-span-9 divide-y divide-[#111111]/10">
            {RESUME_DATA.education.map((edu, idx) => (
              <div
                key={edu.id}
                className={`flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 ${
                  idx === 0 ? 'pb-6' : 'pt-6'
                }`}
              >
                <div>
                  <h4 className="font-display font-bold text-base md:text-lg text-[#111111] tracking-[-0.015em]">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-[#686868] mt-0.5">{edu.institution}</p>
                </div>
                <span className="text-sm text-[#686868] font-medium tabular-nums shrink-0 whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 04 · Skills */}
        <div className="resume-print-block grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 md:py-11 border-b border-[#111111]/12">
          <div className="md:col-span-3 flex items-baseline gap-2.5">
            <span className="font-display font-bold text-xs text-[#0022ff] tabular-nums">04</span>
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#111111]">
              Skills
            </h3>
          </div>
          <div className="md:col-span-9 divide-y divide-[#111111]/10">
            {RESUME_DATA.skillGroups.map((group, idx) => (
              <div
                key={group.id}
                className={`grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${
                  idx === 0
                    ? 'pb-4'
                    : idx === RESUME_DATA.skillGroups.length - 1
                    ? 'pt-4'
                    : 'py-4'
                }`}
              >
                <span className="sm:col-span-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#686868]">
                  {group.label}
                </span>
                <p className="sm:col-span-8 text-[14.5px] md:text-[15px] leading-[1.6] text-[#111111]">
                  {group.items.map((skill, sIdx) => (
                    <span key={skill}>
                      {skill}
                      {sIdx < group.items.length - 1 ? (
                        <span aria-hidden="true" className="mx-2 text-[#0022ff]/70">
                          ·
                        </span>
                      ) : null}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 05 · Projects & Learning */}
        <div className="resume-print-block grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 md:py-11 border-b border-[#111111]/12">
          <div className="md:col-span-3 flex items-baseline gap-2.5">
            <span className="font-display font-bold text-xs text-[#0022ff] tabular-nums">05</span>
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#111111]">
              Projects &amp; Learning
            </h3>
          </div>
          <div className="md:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
              {RESUME_DATA.projectsAndLearning.map((project) => (
                <div key={project.id} className="pt-4 border-t border-[#111111]/12 first:border-t-0 first:pt-0 sm:first:border-t sm:first:pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#686868] mb-1">
                    {project.kind}
                  </p>
                  <h4 className="font-display font-bold text-[15.5px] text-[#111111] tracking-[-0.015em]">
                    {project.title}
                  </h4>
                  <p className="text-sm leading-[1.6] text-[#686868] mt-1.5">{project.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-[#111111]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#686868]">
                Selected QA Links
              </span>
              {PROJECT_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-1 font-medium text-[#111111] hover:text-[#0022ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 06 · Extra-Curricular */}
        <div className="resume-print-block grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 pt-9 md:pt-11">
          <div className="md:col-span-3 flex items-baseline gap-2.5">
            <span className="font-display font-bold text-xs text-[#0022ff] tabular-nums">06</span>
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#111111]">
              Extra-Curricular
            </h3>
          </div>
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
            {RESUME_DATA.extraCurricular.map((item) => (
              <div key={item.id}>
                <h4 className="font-display font-bold text-[15.5px] text-[#111111] tracking-[-0.015em]">
                  {item.organization}
                </h4>
                <p className="text-sm font-medium text-[#0022ff] mt-0.5">{item.role}</p>
                <p className="text-sm leading-[1.6] text-[#686868] mt-1.5">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
