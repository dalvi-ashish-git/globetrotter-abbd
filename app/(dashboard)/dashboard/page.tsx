import { HeroBanner } from '@/components/dashboard/hero-banner';
import { SearchToolbar } from '@/components/dashboard/search-toolbar';
import { PopularDestinations } from '@/components/dashboard/popular-destinations';
import { RecentTrips } from '@/components/dashboard/recent-trips';

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-10">
      <HeroBanner />
      <SearchToolbar />
      <PopularDestinations />
      <RecentTrips />
    </div>
  );
}