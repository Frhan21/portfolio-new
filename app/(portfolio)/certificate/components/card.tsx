'use client';

import type { Certificate } from '@/model/certificate';
import Image from 'next/image';
import Reveal from '@/components/public/reveal';

interface CertificateProps {
  certificates: Certificate[];
}

const CertificateCard = ({ certificates }: CertificateProps) => {
  if (!certificates.length) {
    return (
      <p className="public-muted py-16">
        No certificates available to display.
      </p>
    );
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
      {certificates.map((certificate, index) => (
        <Reveal
          key={certificate.id}
          direction="up"
          delay={(index % 2) * 0.08}
          className="h-full"
        >
          <article className="public-card flex h-full min-w-0 flex-col overflow-hidden rounded-2xl">
            <div className="relative aspect-[1.45] w-full border-b border-[var(--public-line)] bg-[var(--public-elevated)]">
              {certificate.image ? (
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-4 sm:p-6"
                />
              ) : (
                <div className="public-muted flex h-full items-center justify-center text-sm">
                  No image available
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="public-muted mb-2 text-xs font-medium uppercase tracking-widest">
                {certificate.category?.title || 'Certificate'}
              </p>
              <h2 className="public-heading break-words text-lg leading-snug sm:text-xl">
                {certificate.title}
              </h2>
              <div className="mt-auto pt-4">
                <dl className="public-muted grid grid-cols-[1fr_auto] gap-4 border-t border-[var(--public-line)] pt-4 text-xs">
                  <div className="min-w-0">
                    <dt className="mb-1 text-[10px] uppercase tracking-widest">
                      Issuer
                    </dt>
                    <dd className="break-words">
                      {certificate.issuer || 'Unknown Issuer'}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[10px] uppercase tracking-widest">
                      Issued at
                    </dt>
                    <dd>
                      {certificate.issuer_date
                        ? new Date(certificate.issuer_date).toLocaleDateString(
                            'id-ID',
                            {
                              month: 'short',
                              year: 'numeric',
                            }
                          )
                        : 'Unknown Date'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
};

export default CertificateCard;
