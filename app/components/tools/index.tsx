'use client';

import type { CSSProperties, ElementType } from 'react';
import { useReducedMotion } from 'motion/react';
import { FaGitAlt } from 'react-icons/fa';
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGithub,
  SiGo,
  SiLaravel,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import Reveal from '@/components/public/reveal';

type Tool = { name: string; icon: ElementType };

const tools: Tool[] = [
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Laravel', icon: SiLaravel },
  { name: 'Go', icon: SiGo },
  { name: 'Express', icon: SiExpress },
  { name: 'Python', icon: SiPython },
  { name: 'Tailwind', icon: SiTailwindcss },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Prisma', icon: SiPrisma },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Docker', icon: SiDocker },
  { name: 'Figma', icon: SiFigma },
  { name: 'Git', icon: FaGitAlt },
  { name: 'GitHub', icon: SiGithub },
  { name: 'Vercel', icon: SiVercel },
  { name: 'Firebase', icon: SiFirebase },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'VS Code', icon: VscVscode },
];

// Four parallel streams; adjacent columns flow in opposite directions at
// different speeds so the wall never moves in lockstep.
const columns = [
  { duration: '30s', direction: 'normal' as const },
  { duration: '38s', direction: 'reverse' as const },
  { duration: '33s', direction: 'reverse' as const },
  { duration: '42s', direction: 'normal' as const },
].map((config, index) => ({
  ...config,
  tools: tools.filter((_, toolIndex) => toolIndex % 4 === index),
}));

const Tools = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="tech-stack"
      aria-labelledby="tools-heading"
      className="public-container public-section"
    >
      <div className="tools-layout">
        <Reveal direction="up">
          <div>
            <p className="hero-badge">
              <span className="signal-dot" />
              Tech stack
            </p>
            <h2 id="tools-heading" className="public-heading">
              Behind
              <br />
              the build.
            </h2>
            <p className="public-muted mt-6 max-w-sm text-sm leading-7">
              Tools, frameworks, and random tech I genuinely enjoy using — every
              day, in every project.
            </p>
          </div>
        </Reveal>

        {reduceMotion ? (
          <ul className="flex flex-wrap gap-2.5">
            {tools.map(({ name, icon: Icon }) => (
              <li key={name} className="tool-chip">
                <Icon aria-hidden="true" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal direction="up" delay={0.1}>
            <div className="tools-marquee">
              {columns.map(
                ({ tools: columnTools, duration, direction }, index) => (
                  <div
                    key={index}
                    className={`tools-column${
                      index === 3
                        ? ' max-[1100px]:hidden'
                        : index === 2
                          ? ' max-[800px]:hidden'
                          : ''
                    }`}
                    style={
                      {
                        '--marquee-duration': duration,
                        '--marquee-direction': direction,
                      } as CSSProperties
                    }
                  >
                    {[0, 1].map((copy) => (
                      <ul
                        key={copy}
                        aria-hidden={copy === 1 ? 'true' : undefined}
                        className="m-0 list-none p-0"
                      >
                        {columnTools.map(({ name, icon: Icon }) => (
                          <li key={`${copy}-${name}`} className="tool-chip">
                            <Icon aria-hidden="true" />
                            <span>{name}</span>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                )
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Tools;
