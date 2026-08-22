import type { ReactNode } from 'react';

type AuthCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function AuthCard({ title, children, className = '' }: AuthCardProps) {
  return (
    <section className={`w-full ${className}`}>
      <h2 className="mb-3 text-center text-[18px] font-semibold tracking-tight text-slate-800">
        {title}
      </h2>

      <div className="rounded-xl border border-slate-200 bg-white/90 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-sm">
        {children}
      </div>
    </section>
  );
}
