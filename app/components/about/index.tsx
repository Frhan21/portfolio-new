'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import {
  ArrowUpRight,
  Code2,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Palette,
  ServerCog,
} from 'lucide-react';
import type { PortfolioProfile } from '@/model/profile';
import { useMotionCapability } from '@/components/public/use-motion-capability';
import ProfileCard from '@/components/public/reactbits/ProfileCard';
import Reveal from '@/components/public/reveal';
import { Parallax } from '@/components/public/parallax';

const services = [
  {
    title: 'Frontend Development',
    description:
      'Building interactive, responsive user interfaces using React & Next.js.',
    stack: 'React · Next.js · TypeScript',
    Icon: Code2,
  },
  {
    title: 'Backend Development',
    description:
      'Designing secure APIs and server architectures with Node.js and its ecosystem.',
    stack: 'Node.js · Go · PostgreSQL',
    Icon: ServerCog,
  },
  {
    title: 'Fullstack Solutions',
    description:
      'From database design to ready-to-use interfaces: connecting the whole system.',
    stack: 'Prisma · APIs · Deployment',
    Icon: Layers,
  },
  {
    title: 'UI/UX Design',
    description:
      'Prototypes and interfaces built around intuitive, user-centric experiences.',
    stack: 'Figma · Prototyping · Interaction',
    Icon: Palette,
  },
];

export default function About({ profile }: { profile: PortfolioProfile }) {
  const capability = useMotionCapability();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // Theme values only exist on the client; SSR must stay deterministic.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  const palette: 'dark' | 'light' =
    mounted && resolvedTheme === 'dark' ? 'dark' : 'light';
  const social = [
    { label: 'GitHub', href: profile.githubUrl, Icon: Github },
    { label: 'LinkedIn', href: profile.linkedinUrl, Icon: Linkedin },
    { label: 'Instagram', href: profile.instagramUrl, Icon: Instagram },
  ];
  return (
    <>
      <section
        id="about"
        className="public-container public-section about-composition"
      >
        <Reveal direction="up" className="about-copy">
          <p className="hero-badge">
            <span className="signal-dot" />
            About me
          </p>
          <h2 className="public-heading">A little about me.</h2>
          <p className="about-bio">{profile.bio}</p>
          <div className="about-socials">
            {social
              .filter((item) => item.href)
              .map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href!}
                  target="_blank"
                  rel="noreferrer"
                  className="public-button-secondary"
                >
                  <Icon size={17} />
                  {label}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            {profile.twitterUrl && (
              <a
                className="public-button-secondary"
                href={profile.twitterUrl}
                target="_blank"
                rel="noreferrer"
              >
                X / Twitter <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </Reveal>
        <Parallax distance={36}>
          <Reveal direction="scale" delay={0.12}>
            <div className="about-portrait">
              <ProfileCard
                avatarUrl="/profile.png"
                name={profile.displayName}
                title={profile.headline}
                handle="nerddev"
                status="Let’s connect"
                contactText="Contact"
                onContactClick={() => {
                  window.location.href = `mailto:${profile.email}`;
                }}
                theme={palette}
                backdropColor={palette === 'dark' ? '#182b35' : '#e3e9ec'}
                enableTilt={capability.tilt}
                enableMobileTilt={false}
                intro={capability.spatial}
                holo={0.15}
                glare={0.12}
                radius={24}
              />
              <p className="portrait-caption">
                The person behind the projects.
              </p>
            </div>
          </Reveal>
        </Parallax>
      </section>
      <section
        id="service"
        className="public-container public-section capabilities-section"
      >
        <Reveal direction="up" className="section-introduction">
          <h2 className="public-heading">
            What I bring
            <br className="hidden sm:block" /> to the build.
          </h2>
          <p className="public-muted">
            From the interaction you see to the infrastructure you don’t — the
            full stack, end to end.
          </p>
        </Reveal>
        <div className="service-grid">
          {services.map(({ title, description, stack, Icon }, index) => (
            <Reveal key={title} direction="up" delay={0.08 * index}>
              <article className="service-card">
                <div className="service-icon">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p className="public-muted">{description}</p>
                <p className="service-stack">{stack}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
