'use client';

import type { Project } from '@/model/project';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import Reveal from '@/components/public/reveal';

interface CardComponentProps {
  projects: Project[];
  priorityFirstImage?: boolean;
}

export default function CardComponent({
  projects,
  priorityFirstImage = false,
}: CardComponentProps) {
  if (!projects?.length) {
    return (
      <p className="public-muted w-full py-16 text-center">
        No projects available to display.
      </p>
    );
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
      {projects.map((project, index) => {
        const tags = [
          ...new Set(
            (project.tags ?? [])
              .map((tag) => tag.replace(/[\[\]"]/g, '').trim())
              .filter(Boolean)
          ),
        ];

        return (
          <Reveal
            key={project.id}
            direction="up"
            delay={(index % 2) * 0.08}
            className="h-full"
          >
            <article className="public-card group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl">
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.title}`}
                className="relative block aspect-[16/10] overflow-hidden border-b border-[var(--public-line)] bg-[var(--public-elevated)] outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-[#FE7743]"
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 600px"
                    className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                    priority={priorityFirstImage && index === 0}
                  />
                ) : (
                  <span className="public-muted flex h-full items-center justify-center text-sm">
                    Project preview unavailable
                  </span>
                )}
                <span
                  className="absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-[#FE7743] text-slate-950 shadow-lg"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={21} />
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="mb-4 flex items-center gap-2 text-xs font-medium tracking-wide">
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-[#FE7743]"
                    aria-hidden="true"
                  />
                  {project.category?.title ?? 'Project'}
                </div>
                <h3 className="public-heading text-xl leading-snug break-words sm:text-2xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FE7743]"
                  >
                    {project.title}
                  </Link>
                </h3>
                {project.summary && (
                  <p className="public-muted mt-3 line-clamp-3 text-sm leading-relaxed">
                    {project.summary}
                  </p>
                )}
                {tags.length > 0 && (
                  <ul
                    aria-label="Technologies"
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {tags.slice(0, 4).map((tag) => (
                      <li
                        key={tag}
                        className="max-w-full break-words rounded-md border border-[var(--public-line)] px-2.5 py-1 text-xs"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[var(--public-line)] pt-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Read about ${project.title}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold"
                    >
                      Details <ArrowDownRight size={16} aria-hidden="true" />
                    </Link>
                    {project.demo && (
                      <Link
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} demo (new tab)`}
                        className="public-muted inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FE7743]"
                      >
                        Live demo <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    )}
                    {project.github && (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code (new tab)`}
                        className="public-muted inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FE7743]"
                      >
                        <Github size={15} aria-hidden="true" /> Source
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
