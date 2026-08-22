import { RegisterForm } from '../../../components/auth/register-form';

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#f1f5f9_100%)] px-6 py-12">
      <div className="w-full max-w-[620px]">
        <RegisterForm />
      </div>
    </main>
  );
}
