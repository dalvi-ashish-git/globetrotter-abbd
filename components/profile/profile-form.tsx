// components/profile/profile-form.tsx
"use client";

interface ProfileFormProps {
  defaultValues: {
    name: string;
    travelStyle: string;
    bio: string;
  };
  onSubmit: (data: FormData) => void; // wire to actions/profile.actions.ts later
}

export function ProfileForm({ defaultValues, onSubmit }: ProfileFormProps) {
  return (
    <form
      action={onSubmit}
      className="mt-8 grid gap-5 md:grid-cols-2"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
        <input
          name="name"
          defaultValue={defaultValues.name}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Travel style</label>
        <input
          name="travelStyle"
          defaultValue={defaultValues.travelStyle}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500"
        />
      </div>
      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-medium text-slate-700">Bio</label>
        <textarea
          name="bio"
          defaultValue={defaultValues.bio}
          rows={4}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500"
        />
      </div>
      <div className="md:col-span-2">
        <button type="submit" className="btn-primary">Save profile</button>
      </div>
    </form>
  );
}