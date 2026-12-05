'use client';

import { use } from 'react';
import Pagination from '../components/pagination';
import { useQueryExperience } from '@/app/components/experience/hooks/use-query-experience';
import { ExperienceTimelineSkeleton } from './components/experience-skeleton';
import { formatDate } from '@/lib/date';

const PAGE_SIZE = 10;

type ExperiencePageProps = {
  searchParams?: Promise<{ page?: string }> | { page?: string };
};

const ExperiencePage = ({ searchParams }: ExperiencePageProps) => {
  const resolvedSearchParams =
    searchParams instanceof Promise ? use(searchParams) : searchParams;
  const requestedPage = Number(resolvedSearchParams?.page ?? '1');
  const currentPage =
    Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const { data, isLoading, isError } = useQueryExperience(
    PAGE_SIZE,
    currentPage
  );
  const totalPages = data?.meta.totalPages ?? 1;
  const totalItems = data?.meta.total ?? 0;
  const experiences = data?.items ?? [];
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * PAGE_SIZE, totalItems);

  return (
    <div className="public-container pb-20 pt-10 sm:pt-16">
      <header className="mb-12 grid gap-6 border-b border-[var(--public-line)] pb-10 md:grid-cols-[1.4fr_1fr] md:items-end sm:mb-16">
        <div>
          <p className="hero-badge">
            <span className="signal-dot" />
            Career / Experience
          </p>
          <h1 className="public-heading">
            Work
            <br />
            experience.
          </h1>
        </div>
        <p className="public-muted max-w-sm text-sm leading-7 md:justify-self-end">
          Perjalanan karir profesional saya di industri teknologi.
        </p>
      </header>
      {isLoading ? (
        <div role="status" aria-label="Loading experience">
          <ExperienceTimelineSkeleton count={3} />
        </div>
      ) : isError || !experiences.length ? (
        <section className="public-card p-10">
          <p className="public-muted">Experience data is not available yet.</p>
        </section>
      ) : (
        <>
          <ol className="experience-timeline mb-12">
            {experiences.map((exp) => (
              <li
                key={exp.id}
                className="experience-node grid gap-5 pb-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12"
              >
                <div>
                  <p className="public-muted text-xs font-medium leading-6 tracking-wide">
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
                  <p className="mt-2 break-words text-sm font-medium text-primary">
                    {exp.company}
                  </p>
                </div>
                <article className="min-w-0">
                  <h2 className="public-heading break-words text-2xl font-semibold tracking-tight sm:text-3xl">
                    {exp.position}
                  </h2>
                  <p className="public-muted mt-5 whitespace-pre-line break-words text-sm leading-7 sm:text-base">
                    {exp.description}
                  </p>
                  <ul aria-label="Skills" className="mt-6 flex flex-wrap gap-2">
                    {exp.badges.map((badge, index) => (
                      <li
                        key={index}
                        className="public-muted max-w-full break-words rounded-md bg-[var(--public-elevated)] px-3 py-1.5 text-xs"
                      >
                        {badge.replace(/[\[\]"]/g, '').trim()}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
          <Pagination
            page={currentPage}
            totalPage={totalPages}
            totalItems={totalItems}
            pageLabel={`${startItem}-${endItem}`}
            basePath="/experience"
          />
        </>
      )}
    </div>
  );
};

export default ExperiencePage;
