'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Certificate } from '@/model/certificate';

/**
 * Vertical marquee: every certificate flows top -> bottom, one by one.
 * The list is rendered twice so the -50% keyframe loops seamlessly;
 * the duplicate is aria-hidden and hover pauses the stream.
 */
export default function CertificateSlider({
  certificates,
}: {
  certificates: Certificate[];
}) {
  const reduceMotion = useReducedMotion();
  if (!certificates.length)
    return (
      <p className="public-muted py-12">
        Certificates will appear here when available.
      </p>
    );

  // Slow enough to read a title, fast enough to stay alive: ~1 item / 1.2s.
  const duration = Math.max(30, certificates.length * 5);

  const item = (cert: Certificate, copy: number) => (
    <article key={`${copy}-${cert.id}`} className="certificate-marquee-item">
      <div className="certificate-marquee-image">
        {cert.image && (
          <Image
            src={cert.image}
            alt={copy === 0 ? cert.title : ''}
            fill
            sizes="(max-width: 640px) 90vw, 560px"
            className="object-contain"
          />
        )}
      </div>
      <div className="certificate-marquee-meta">
        <h3>{cert.title}</h3>
        <p>{cert.issuer}</p>
      </div>
    </article>
  );

  if (reduceMotion) {
    return (
      <div className="certificate-marquee">
        <div className="certificate-track">
          {certificates.map((cert) => item(cert, 0))}
        </div>
      </div>
    );
  }

  return (
    <div className="certificate-marquee">
      <div
        className="certificate-track"
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        {certificates.map((cert) => item(cert, 0))}
        {certificates.map((cert) => item(cert, 1))}
      </div>
    </div>
  );
}
