import { LexicalRenderer } from '@/components/lexical/renderer';
import { getProjectBySlug } from '@/server/services/project.server';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';

type ProjectDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} | M Farhan Ramadhan`,
    description: project.summary ?? undefined,
    openGraph: {
      title: project.title,
      description: project.summary ?? undefined,
      images: project.image ? [{ url: project.image }] : [],
      type: 'article',
    },
  };
}

const ProjectDetailPage = async ({ params }: ProjectDetailProps) => {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const cleanTags = [
    ...new Set(
      (project.tags ?? [])
        .map((tag) => tag.replace(/[\[\]"]/g, '').trim())
        .filter(Boolean)
    ),
  ];

  return (
    <article className="public-container min-w-0 py-10 sm:py-16">
      <Link
        href="/projects"
        className="public-muted mb-10 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FE7743]"
      >
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>

      <header className="mb-10 grid min-w-0 gap-8 lg:grid-cols-[1fr_280px] lg:gap-14">
        <div className="min-w-0">
          {project.category?.title && (
            <p className="public-muted mb-5 flex items-center gap-2 text-xs font-medium tracking-wide">
              <span
                className="size-1.5 rounded-full bg-[#FE7743]"
                aria-hidden="true"
              />
              {project.category.title}
            </p>
          )}
          <h1 className="public-heading max-w-4xl break-words text-4xl leading-[1.08] sm:text-5xl">
            {project.title}
          </h1>
          {project.summary && (
            <p className="public-muted mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
              {project.summary}
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-col justify-end gap-6 border-t border-[var(--public-line)] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
          {cleanTags.length > 0 && (
            <div>
              <h2 className="public-muted mb-3 text-xs font-medium uppercase tracking-wider">
                Built with
              </h2>
              <ul className="flex flex-wrap gap-2">
                {cleanTags.map((tag) => (
                  <li
                    key={tag}
                    className="max-w-full break-words rounded-md border border-[var(--public-line)] px-2.5 py-1.5 text-xs"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {(project.demo || project.github) && (
            <div className="flex flex-wrap gap-3">
              {project.demo && (
                <Link
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open live demo (new tab)"
                  className="public-button inline-flex min-h-12 items-center justify-center gap-2 px-5 text-sm font-semibold"
                >
                  Live demo <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View source code (new tab)"
                  className="public-button-secondary inline-flex min-h-12 items-center justify-center gap-2 px-5 text-sm font-medium"
                >
                  <Github size={16} aria-hidden="true" /> Source code
                </Link>
              )}
            </div>
          )}
        </div>
      </header>

      {project.image && (
        <div className="public-card relative mb-12 aspect-video w-full overflow-hidden rounded-2xl">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1080px"
            className="object-contain object-top"
          />
        </div>
      )}

      {/* Text column is exactly as wide as the thumbnail above it. */}
      <section
        aria-label="Project details"
        className="min-w-0 pb-12 [overflow-wrap:anywhere] [&_img]:max-w-full [&_pre]:max-w-full [&_pre]:overflow-x-auto"
      >
        {project.content ? (
          <LexicalRenderer content={project.content} />
        ) : (
          <p className="public-muted border-l-2 border-[#FE7743] py-2 pl-5 leading-relaxed">
            Detailed write-up for this project is coming soon.
          </p>
        )}
      </section>
      <footer className="flex justify-between border-t border-[var(--public-line)] pt-6">
        <Link
          href="/projects"
          className="public-button-secondary inline-flex min-h-12 items-center gap-3 px-6 text-sm font-medium"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Explore more projects
        </Link>
      </footer>
    </article>
  );
};

export default ProjectDetailPage;
