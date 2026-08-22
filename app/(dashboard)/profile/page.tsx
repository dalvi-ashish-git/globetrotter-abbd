"use client";

import { useRouter } from "next/navigation";
import { ProfileHeader } from "@/components/profile/profile-header";
import { TripSection } from "@/components/profile/trip-section";

// Replace with real fetched data
const user = {
  name: "Alex Traveler",
  email: "alex@example.com",
  bio: "I love slow travel, food markets, and multi-city adventures.",
};

const preplannedTrips = [
  { id: "1", name: "Trip 1" },
  { id: "2", name: "Trip 2" },
  { id: "3", name: "Jrjtkt" },
];

const previousTrips = [
  { id: "4", name: "Trip 4" },
  { id: "5", name: "Trip 5" },
  { id: "6", name: "Trip 6" },
];

export default function ProfilePage() {
  const router = useRouter();

  const handleView = (tripId: string) => {
    router.push(`/trips/${tripId}/itinerary`);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <ProfileHeader name={user.name} email={user.email} bio={user.bio} />
      </div>

      <div className="glass-panel p-6">
        <TripSection title="Preplanned Trips" trips={preplannedTrips} onView={handleView} />
        <TripSection title="Previous Trips" trips={previousTrips} onView={handleView} />
      </div>
    </div>
  );
}