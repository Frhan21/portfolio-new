'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import type { PortfolioProfile } from '@/model/profile';
import Reveal from '@/components/public/reveal';

export default function Contact({ profile }: { profile: PortfolioProfile }) {
  const [opened, setOpened] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `New Inquiry from ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  return (
    <section
      id="contact"
      className="public-container public-section public-contact"
    >
      <Reveal direction="up">
        <div>
          <p className="hero-badge">
            <span className="signal-dot" />
            Contact
          </p>
          <h2 className="public-heading">
            Your next idea.
            <br />
            Let’s build it.
          </h2>
          <p className="public-muted mt-6 max-w-md text-base leading-8">
            Whether it’s a startup, AI tool, portfolio, or a late-night idea —
            let’s talk about what you have in mind.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex min-h-11 max-w-full items-center gap-3 break-all text-sm font-medium"
          >
            <Mail size={18} className="shrink-0 text-primary" />
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="public-button-secondary"
              >
                GitHub
                <ArrowUpRight size={16} />
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="public-button-secondary"
              >
                LinkedIn
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </Reveal>
      <Reveal direction="scale" delay={0.1}>
        <form onSubmit={submit} className="contact-form space-y-5">
          <div>
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              placeholder="How should I call you?"
            />
          </div>
          <div>
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="contact-message">What do you have in mind?</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Tell me a little about your project…"
            />
          </div>
          <button type="submit" className="public-button w-full">
            Open email draft
            <ArrowUpRight size={18} />
          </button>
          <p className="public-muted text-xs leading-6" role="status">
            {opened
              ? 'Your email app should open with a draft. If it did not, use the email link beside this form.'
              : 'This opens your email app with a draft. Nothing is sent automatically.'}
          </p>
        </form>
      </Reveal>
    </section>
  );
}
