'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleUserRound, Loader2 } from 'lucide-react';
import { AuthCard } from './auth-card';
import { registerSchema, type RegisterInput } from '@/lib/validations/auth.schema';

const inputClassName =
  'w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100';

export function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      city: '',
      country: '',
      bio: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterInput) => {
    setServerError(null);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !data.success) {
        setServerError(data.error ?? 'Unable to create your account right now.');
        return;
      }

      // Auto sign-in after successful registration.
      const result = await signIn('credentials', {
        email: values.email.trim().toLowerCase(),
        password: values.password,
        redirect: false,
      });

      if (!result || result.error) {
        router.push('/login?registered=1');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setServerError('Something went wrong. Please try again.');
    }
  };

  return (
    <AuthCard title="Register" className="max-w-[500px]">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="flex justify-center pb-1">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-emerald-200 bg-emerald-50 text-emerald-500 shadow-inner">
            <CircleUserRound className="h-10 w-10" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="firstName" className="block text-sm font-medium text-slate-600">
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="First Name"
              autoComplete="given-name"
              {...register('firstName')}
              className={inputClassName}
            />
            {errors.firstName && (
              <p className="text-xs font-medium text-red-600">{errors.firstName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="lastName" className="block text-sm font-medium text-slate-600">
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="Last Name"
              autoComplete="family-name"
              {...register('lastName')}
              className={inputClassName}
            />
            {errors.lastName && (
              <p className="text-xs font-medium text-red-600">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-slate-600">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email Address"
              autoComplete="email"
              {...register('email')}
              className={inputClassName}
            />
            {errors.email && (
              <p className="text-xs font-medium text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-slate-600">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Phone Number"
              autoComplete="tel"
              {...register('phone')}
              className={inputClassName}
            />
            {errors.phone && (
              <p className="text-xs font-medium text-red-600">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="city" className="block text-sm font-medium text-slate-600">
              City
            </label>
            <input
              id="city"
              type="text"
              placeholder="City"
              autoComplete="address-level2"
              {...register('city')}
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="country" className="block text-sm font-medium text-slate-600">
              Country
            </label>
            <input
              id="country"
              type="text"
              placeholder="Country"
              autoComplete="country-name"
              {...register('country')}
              className={inputClassName}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="bio" className="block text-sm font-medium text-slate-600">
            Additional Information...
          </label>
          <textarea
            id="bio"
            rows={3}
            placeholder="Tell us about your travel style..."
            {...register('bio')}
            className={`${inputClassName} resize-none`}
          />
          {errors.bio && (
            <p className="text-xs font-medium text-red-600">{errors.bio.message}</p>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-slate-600">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              {...register('password')}
              className={inputClassName}
            />
            {errors.password && (
              <p className="text-xs font-medium text-red-600">{errors.password.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-600">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              autoComplete="new-password"
              {...register('confirmPassword')}
              className={inputClassName}
            />
            {errors.confirmPassword && (
              <p className="text-xs font-medium text-red-600">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>

        {serverError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
          >
            {serverError}
          </p>
        )}

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-600 bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {isSubmitting ? 'Creating account…' : 'Register'}
          </button>
        </div>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-brand-600 hover:text-brand-700">
            Sign in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}