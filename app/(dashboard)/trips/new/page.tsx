import { TripForm } from '@/components/trips/trip-form';
import { TripSuggestions } from '@/components/trips/trip-suggestions';

export default function NewTripPage() {
  return (
    <div className="space-y-8 pb-10">
      <TripForm />
      <TripSuggestions />
    </div>
  );
}