import { FC, ReactNode } from 'react';

interface AuthLayoutProps {
  title: string;
  children: ReactNode;
}

const AuthLayout: FC<AuthLayoutProps> = ({ title, children }) => {
  return (
    <div className="auth-shell dashboard-canvas flex min-h-screen items-center justify-center bg-[var(--dashboard-canvas)] p-4 text-foreground sm:p-6 lg:p-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="wordmark-badge mx-auto mb-4 inline-flex">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            {title}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Welcome back — the signal is waiting.
          </p>
        </div>
        <div className="w-full rounded-2xl border border-border bg-card p-8 shadow-[0_18px_60px_-42px_rgba(31,41,55,0.45)]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
