import { TripCalendar } from "@/components/trips/trip-calendar";

export default function TripCalendarPage() {
  const dummyTrips = [
    {
      id: "1",
      title: "PARIS TRIP",
      startDate: "2024-01-04",
      endDate: "2024-01-05",
    },
    {
      id: "2",
      title: "NYC – GETAWAY",
      startDate: "2024-01-14",
      endDate: "2024-01-15",
    },
    {
      id: "3",
      title: "JAPAN ADVENTURE",
      startDate: "2024-01-16",
      endDate: "2024-01-21",
    },
    {
      id: "4",
      title: "NYC GETAWAY",
      startDate: "2024-01-28",
      endDate: "2024-01-28",
    },
  ];

  return (
    <div className="container mx-auto py-6">
      <TripCalendar trips={dummyTrips} />
    </div>
  );
}