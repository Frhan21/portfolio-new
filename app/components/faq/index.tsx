'use client';

'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Reveal from '@/components/public/reveal';

const questions = [
  {
    question: 'What kind of projects do you usually work on?',
    answer:
      "I usually work on web-based projects, ranging from landing pages, company profiles, and admin dashboards, to complex web apps (Fullstack). Lately, I've also been exploring AI integrations in applications.",
  },
  {
    question: "What's your go-to tech stack for building websites?",
    answer:
      'For the frontend, React and Next.js, with TailwindCSS for styling. For the backend, I often use Node.js (Express), or sometimes Go if I need more performance. My favorite databases are PostgreSQL and MongoDB.',
  },
  {
    question: 'Can you build a project from scratch to release?',
    answer:
      'I can help from UI/UX research, translating designs into code, building APIs on the backend, connecting to the database, to finally deploying it so it can be accessed by everyone.',
  },
  {
    question: 'How does the process work for freelance projects?',
    answer:
      "Contact me via email or DM on my social media. We'll discuss your idea, feature requirements, timeline, and budget. Once we agree, we'll start executing the project.",
  },
];
export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="public-container public-section public-faq">
      <Reveal direction="up">
        <div>
          <p className="hero-badge">
            <span className="signal-dot" />
            FAQ
          </p>
          <h2 className="public-heading">
            Before we
            <br /> start building.
          </h2>
          <p className="public-muted mt-6 max-w-sm text-base leading-7">
            A few answers about the work, the tools, and how to get started.
          </p>
        </div>
      </Reveal>
      <Reveal direction="up" delay={0.1}>
        <div>
          {questions.map((item, index) => (
            <div key={item.question} className="faq-item">
              <h3>
                <button
                  aria-expanded={open === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  {item.question}
                  {open === index ? (
                    <Minus className="shrink-0 text-primary" size={20} />
                  ) : (
                    <Plus className="shrink-0" size={20} />
                  )}
                </button>
              </h3>
              <div
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                hidden={open !== index}
                className="faq-answer"
              >
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
