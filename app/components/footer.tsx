import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getPublicPortfolioProfile } from '@/server/services/profile.server';

export default async function Footer() {
  const profile = await getPublicPortfolioProfile();
  const links = [
    { label: 'GitHub', href: profile.githubUrl },
    { label: 'LinkedIn', href: profile.linkedinUrl },
    { label: 'Instagram', href: profile.instagramUrl },
  ];
  return (
    <footer className="public-footer">
      <div className="public-container">
        <div className="footer-top">
          <Link href="/" className="public-wordmark">
            Nerd Dev<span className="wordmark-dot">.</span>
          </Link>
          <p>
            Turning ideas into reliable digital experiences. Reach out for
            collaborations or freelance projects.
          </p>
          <a className="public-button" href={`mailto:${profile.email}`}>
            Let’s connect
            <ArrowUpRight size={17} />
          </a>
        </div>
        <p className="footer-name" aria-hidden="true">
          Always building.
        </p>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {profile.displayName}
          </p>
          <div className="footer-socials">
            {links
              .filter((link) => link.href)
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href!}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            <Link href="/dashboard">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
