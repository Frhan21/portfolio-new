import { getCertificates } from '@/server/services/certificate.server';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import CertificateSlider from './certificate-slider';
import Reveal from '@/components/public/reveal';
import { Parallax } from '@/components/public/parallax';

const Certificate = async () => {
  const certificates = await getCertificates();

  return (
    <section
      id="certificates"
      aria-labelledby="certificate-heading"
      className="public-container public-section"
    >
      <div className="certificates-layout">
        <Reveal direction="up">
          <div>
            <p className="hero-badge">
              <span className="signal-dot" />
              Certificates
            </p>
            <h2 id="certificate-heading" className="public-heading">
              Always
              <br />a student.
            </h2>
            <p className="public-muted mt-6 max-w-sm text-sm leading-7">
              Still learning, still experimenting, still shipping things.
            </p>
            <Link href="/certificate" className="public-button-secondary mt-8">
              All certificates <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </Reveal>
        <div className="min-w-0">
          {certificates.length ? (
            <Parallax distance={28}>
              <Reveal direction="scale">
                <CertificateSlider certificates={certificates} />
              </Reveal>
            </Parallax>
          ) : (
            <p className="public-muted py-10 text-sm">
              Certificate data is not available yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Certificate;
