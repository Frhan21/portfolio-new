'use client';

import { formatDate } from '@/lib/date';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useQueryExperience } from './hooks/use-query-experience';
import Reveal from '@/components/public/reveal';

const Experience = () => {
  const { data: experiences, isLoading, isError } = useQueryExperience();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="public-container public-section"
    >
      <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal direction="up" className="lg:sticky lg:top-28">
          <div>
            <p className="hero-badge">
              <span className="signal-dot" />
              Experience
            </p>
            <h2 id="experience-heading" className="public-heading">
              Outside
              <br />
              my localhost.
            </h2>
            <p className="public-muted mt-6 max-w-sm text-sm leading-7">
              A mix of professional work, organization experience, and
              real-world projects that shaped how I build, design, and
              communicate.
            </p>
            <Link
              href="/experience"
              className="public-button-secondary mt-8 inline-flex"
            >
              All experience <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </Reveal>
        <div className="min-w-0">
          {isLoading ? (
            <p role="status" className="public-muted py-8 text-sm">
              Loading experience…
            </p>
          ) : isError || !experiences?.items.length ? (
            <p className="public-muted py-8 text-sm">
              Experience data is not available yet.
            </p>
          ) : (
            <ol className="experience-timeline">
              {experiences.items.slice(0, 3).map((exp) => (
                <li key={exp.id} className="experience-node pb-2">
                  <p className="public-muted mb-4 text-xs font-medium tracking-wide">
                    {formatDate(exp.startDate, 'en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                    {' — '}
                    {exp.endDate
                      ? formatDate(exp.endDate, 'en-US', {
                          month: 'short',
                          year: 'numeric',
                        })
                      : 'Present'}
                  </p>
                  <h3 className="public-heading break-words text-xl font-semibold tracking-tight sm:text-2xl">
                    {exp.position}
                  </h3>
                  <p className="mt-2 break-words text-sm font-medium text-primary">
                    {exp.company}
                  </p>
                  <p className="public-muted mt-5 whitespace-pre-line break-words text-sm leading-7">
                    {exp.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
                    {exp.badges.map((badge, index) => (
                      <li
                        key={index}
                        className="public-muted max-w-full break-words rounded-md bg-[var(--public-elevated)] px-2.5 py-1.5 text-xs"
                      >
                        {badge.replace(/[\[\]"]/g, '').trim()}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
