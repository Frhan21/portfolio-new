'use client';

import CardComponent from '@/app/components/card';
import { useQueryProject } from '@/app/components/project/hooks/use-query-project';
import { ProjectCardSkeleton } from '@/app/components/project/project-skeleton';
import { use } from 'react';
import Link from 'next/link';
import Pagination from '../components/pagination';

const PAGE_SIZE = 6;

type ProjectPageProps = {
  searchParams?: Promise<{ page?: string }> | { page?: string };
};

const ProjectPage = ({ searchParams }: ProjectPageProps) => {
  const resolvedSearchParams =
    searchParams instanceof Promise ? use(searchParams) : searchParams;
  const requestedPage = Number(resolvedSearchParams?.page ?? '1');
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const { data, isLoading, isError, refetch } = useQueryProject(
    PAGE_SIZE,
    currentPage
  );

  const totalPages = data?.meta.totalPages ?? 1;
  const totalItems = data?.meta.total ?? 0;
  const paginatedProjects = data?.items ?? [];
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * PAGE_SIZE, totalItems);
  const pageLabel = `${startItem}-${endItem}`;

  return (
    <div className="public-container min-w-0 space-y-10 py-12 sm:py-20">
      <header className="grid gap-6 border-b border-slate-200 pb-10 md:grid-cols-[1.2fr_1fr] md:items-end dark:border-slate-800">
        <div>
          <p className="public-muted mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
            Project archive
          </p>
          <h1 className="public-heading text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
            My projects<span className="text-[#FE7743]">.</span>
          </h1>
        </div>
        <p className="public-muted max-w-md text-sm leading-relaxed">
          A collection of my web development and UI design work. Open a project
          to explore its details, live demo and source code.
        </p>
      </header>
      {isLoading ? (
        <div
          role="status"
          aria-label="Loading projects"
          className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8"
        >
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      ) : isError || !paginatedProjects.length ? (
        <section
          role="status"
          className="public-card flex min-h-60 flex-col items-center justify-center rounded-2xl border border-slate-200 p-6 text-center dark:border-slate-800"
        >
          <p className="public-muted">
            {isError
              ? 'Projects could not be loaded.'
              : 'No projects found on this page.'}
          </p>
          {isError ? (
            <button
              type="button"
              onClick={() => void refetch()}
              className="public-button-secondary mt-4 min-h-11 px-5"
            >
              Try again
            </button>
          ) : currentPage > 1 ? (
            <Link
              href="/projects"
              className="public-button-secondary mt-4 inline-flex min-h-11 items-center px-5"
            >
              Back to first page
            </Link>
          ) : null}
        </section>
      ) : (
        <>
          <CardComponent projects={paginatedProjects} priorityFirstImage />
          <Pagination
            page={currentPage}
            totalPage={totalPages}
            totalItems={totalItems}
            pageLabel={pageLabel}
            basePath="/projects"
          />
        </>
      )}
    </div>
  );
};

export default ProjectPage;
