'use client';

import { ArrowDown, ArrowUpRight, Sparkle } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  SiGo,
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si';
import type { PortfolioProfile } from '@/model/profile';
import { useMotionCapability } from '@/components/public/use-motion-capability';
import TrueFocus from '@/components/public/reactbits/TrueFocus';
import RotatingText from '@/components/public/reactbits/RotatingText';
import { ChipParallax } from '@/components/public/parallax';
import CvModal from './cv-modal';

const floatChips = [
  { Icon: SiReact, color: '#22d3ee', style: { top: '16%', left: '4%' } },
  {
    Icon: SiLaravel,
    color: '#ef4444',
    style: { top: '18%', right: '9%' },
    desktopOnly: true,
  },
  { Icon: SiNodedotjs, color: '#16a34a', style: { top: '48%', left: '7%' } },
  {
    Icon: SiNextdotjs,
    color: undefined,
    style: { bottom: '22%', left: '12%' },
    desktopOnly: true,
  },
  {
    Icon: SiTypescript,
    color: '#2563eb',
    style: { bottom: '34%', right: '8%' },
    desktopOnly: true,
  },
  { Icon: SiGo, color: '#06b6d4', style: { top: '44%', right: '4%' } },
];

export default function Home({ profile }: { profile: PortfolioProfile }) {
  const sectionRef = useRef<HTMLElement>(null);
  const capability = useMotionCapability();
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.1]);

  useEffect(() => {
    // ReactBits text effects measure the DOM and must run after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="signal-hero public-container"
    >
      {/* Floating tech chips — ambient, pointer-transparent, static under reduced motion. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {floatChips.map(({ Icon, color, style, desktopOnly }, index) => (
          <ChipParallax
            key={style.top + (style.left ?? '') + (style.right ?? '')}
            progress={scrollYProgress}
            depth={(index % 2 === 0 ? 1 : -1) * (40 + index * 18)}
          >
            <motion.div
              className={`hero-float${desktopOnly ? ' hidden md:grid' : ''}`}
              style={style}
              {...(!reduceMotion && {
                animate: { y: [-9, 9, -9] },
                transition: {
                  repeat: Infinity,
                  duration: 5 + index * 1.3,
                  ease: 'easeInOut',
                },
              })}
            >
              <Icon style={color ? { color } : undefined} />
            </motion.div>
          </ChipParallax>
        ))}
        <Sparkle
          className="hero-sparkle"
          style={{ top: '12%', left: '26%' }}
          size={18}
        />
        <Sparkle
          className="hero-sparkle hidden md:block"
          style={{ top: '8%', right: '30%' }}
          size={22}
        />
        <Sparkle
          className="hero-sparkle"
          style={{ bottom: '24%', left: '18%' }}
          size={22}
        />
        <Sparkle
          className="hero-sparkle hidden md:block"
          style={{ bottom: '18%', right: '16%' }}
          size={16}
        />
      </div>

      <motion.div
        className="signal-hero-copy"
        style={
          reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }
        }
      >
        <p className="hero-badge">
          <span className="signal-dot" />
          Hello, I’m {profile.displayName}
        </p>
        {mounted ? (
          <div className="hero-focus" role="heading" aria-level={1}>
            <span className="sr-only">{profile.headline}</span>
            <span aria-hidden="true">
              <TrueFocus
                sentence={profile.headline}
                focusStyle="brackets"
                borderColor="#fe7743"
                glowColor="rgba(254, 119, 67, 0.35)"
                cornerSize={14}
                borderWidth={2}
                blurAmount={capability.spatial ? 3 : 0}
                animationDuration={0.55}
                pauseBetweenAnimations={2.2}
                manualMode={!capability.spatial}
              />
            </span>
          </div>
        ) : (
          <h1 className="hero-focus">{profile.headline}</h1>
        )}
        <div className="hero-rotation">
          <span>I build</span>
          {mounted && (
            <span aria-label="Frontend, backend and fullstack development">
              <RotatingText
                texts={['interfaces.', 'APIs.', 'fullstack apps.']}
                effect="flip"
                rotationInterval={3200}
                auto={capability.spatial}
                mainClassName="hero-rotating-text"
              />
            </span>
          )}
        </div>
        <p className="hero-description">
          From the first interaction to the systems behind it. Explore the
          projects, tools, and experiments that shape how I build.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="public-button">
            Explore my work <ArrowUpRight size={18} />
          </a>
          {profile.cvUrl && (
            <CvModal cvUrl={profile.cvUrl} name={profile.displayName} />
          )}
        </div>
        <a className="hero-scroll" href="#about">
          <ArrowDown size={16} /> A little about me
        </a>
      </motion.div>
    </section>
  );
}
