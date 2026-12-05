'use client';

import { useQueryCategory } from '@/app/hooks/category-hooks/use-query-category';
import { useQueryProject } from './hooks/use-query-project';
import ProjectList from './project-list';
import ProjectSkeleton from './project-skeleton';
import Reveal from '@/components/public/reveal';

const Project = () => {
  const project = useQueryProject();
  const category = useQueryCategory();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="public-container public-section scroll-mt-24"
    >
      <Reveal direction="up" className="section-introduction">
        <div>
          <p className="hero-badge">
            <span className="signal-dot" />
            Selected work
          </p>
          <h2 id="projects-heading" className="public-heading">
            Ideas, made real.
          </h2>
        </div>
        <p className="public-muted">
          A selection of my web development and UI design projects. Explore the
          details, try a demo, or look through the code.
        </p>
      </Reveal>

      {project.isLoading || category.isLoading ? (
        <div role="status" aria-label="Loading projects">
          <ProjectSkeleton cardCount={4} />
        </div>
      ) : project.isError ? (
        <div role="status" className="public-card p-8">
          <p className="public-muted">Projects could not be loaded.</p>
          <button
            type="button"
            onClick={() => void project.refetch()}
            className="public-button-secondary mt-4 min-h-11 px-5"
          >
            Try again
          </button>
        </div>
      ) : (
        <ProjectList
          projects={project.data?.items ?? []}
          categories={category.data?.items ?? []}
        />
      )}
    </section>
  );
};

export default Project;
