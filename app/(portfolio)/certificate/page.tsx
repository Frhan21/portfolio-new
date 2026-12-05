'use client';

import CertificateCard from './components/card';
import { useQueryCertificate } from '@/app/components/certificate/hooks/use-query-certificate';

// One page, every certificate, shown as a grid.
const PAGE_SIZE = 100;

const CertificatePage = () => {
  const { data, isLoading, isError } = useQueryCertificate(PAGE_SIZE, 1);
  const certificates = data?.items ?? [];

  return (
    <div className="public-container space-y-10 pb-20 pt-10 sm:pt-16">
      <header className="grid gap-6 border-b border-[var(--public-line)] pb-10 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="hero-badge">
            <span className="signal-dot" />
            Learning / Credentials
          </p>
          <h1 className="public-heading">License &amp; certification.</h1>
        </div>
        <p className="public-muted max-w-sm text-sm leading-7 md:justify-self-end">
          Proof of competency and continuous learning in modern technologies.
        </p>
      </header>
      {isLoading ? (
        <div
          role="status"
          aria-label="Loading certificates"
          className="grid w-full gap-8 sm:grid-cols-2"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl bg-[var(--public-elevated)]"
            />
          ))}
        </div>
      ) : isError || !certificates.length ? (
        <section className="public-card p-10">
          <p className="public-muted">Certificate data is not available yet.</p>
        </section>
      ) : (
        <CertificateCard certificates={certificates} />
      )}
    </div>
  );
};

export default CertificatePage;
