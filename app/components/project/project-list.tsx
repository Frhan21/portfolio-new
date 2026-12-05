'use client';

import type { Category } from '@/model/category';
import type { Project } from '@/model/project';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import CardComponent from '../card';

export default function ProjectList({
  projects,
  categories,
}: {
  projects: Project[];
  categories: Category[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category?.title === activeCategory
        );
  const displayProjects = filteredProjects.slice(0, 6);

  return (
    <div className="w-full min-w-0">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <p
          className="public-muted text-xs"
          aria-live="polite"
          aria-atomic="true"
        >
          {displayProjects.length}{' '}
          {displayProjects.length === 1 ? 'project' : 'projects'} shown
        </p>
        <Select value={activeCategory} onValueChange={setActiveCategory}>
          <SelectTrigger
            aria-label="Filter projects by category"
            className="min-h-11 w-full max-w-full rounded-xl border-[var(--public-line)] bg-[var(--public-surface)] px-4 text-sm sm:w-60"
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="All">All categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.title}>
                {category.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {displayProjects.length === 0 ? (
        <div className="public-card flex min-h-60 flex-col items-center justify-center p-6 text-center">
          <p className="public-muted">
            No projects available for this category.
          </p>
          {activeCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="public-button-secondary mt-4 min-h-11 px-5"
            >
              Show all categories
            </button>
          )}
        </div>
      ) : (
        <CardComponent projects={displayProjects} />
      )}

      <div className="mt-10 flex justify-end">
        <Link
          href="/projects"
          className="public-button-secondary inline-flex min-h-12 items-center justify-center gap-3 px-6 text-sm font-medium"
        >
          All projects <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
