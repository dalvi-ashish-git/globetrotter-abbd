import { ItineraryBuilder } from '@/components/trips/itinerary-builder';

interface PageProps {
  params: Promise<{ tripId: string }>;
}

export default async function TripBuilderPage({ params }: PageProps) {
  const { tripId } = await params;

  return (
    <div className="mx-auto max-w-4xl pb-12">
      <ItineraryBuilder tripId={tripId} />
    </div>
  );
}