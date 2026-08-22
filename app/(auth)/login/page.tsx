import { Suspense } from 'react';
import type { Metadata } from 'next';
import { LoginForm } from '@/components/auth/login-form';

export const metadata: Metadata = {
  title: 'Login',
};

export default function LoginPage() {
  return (
    <div className="w-full max-w-[420px]">
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}