// components/profile/profile-header.tsx
interface ProfileHeaderProps {
  name: string;
  email: string;
  bio: string;
}

export function ProfileHeader({ name, email, bio }: ProfileHeaderProps) {
  const initials = name.split(" ").map((n) => n[0]).join("");

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 text-xl font-bold text-white">
        {initials}
      </div>
      <div className="flex-1 rounded-xl border border-slate-200 p-4">
        <h2 className="text-xl font-bold text-slate-900">{name}</h2>
        <p className="text-slate-500">{email}</p>
        <p className="mt-2 text-slate-700">{bio}</p>
        {/* Replace with a real edit trigger (opens ProfileForm / modal) */}
        <button className="mt-3 text-sm font-medium text-brand-600 underline">
          Edit details
        </button>
      </div>
    </div>
  );
}