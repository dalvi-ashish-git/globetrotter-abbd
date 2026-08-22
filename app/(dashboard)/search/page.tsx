'use client';

import { useState, useMemo } from 'react';
import { SearchBar } from '@/components/search/search-bar';
import { SearchResults } from '@/components/search/search-results';
import { ActivityItem } from '@/components/search/activity-result';
import { DestinationItem } from '@/components/search/destination-result';

const mockData: (ActivityItem | DestinationItem)[] = [
  {
    id: 'act-1',
    type: 'activity',
    name: 'Tandem Paragliding Flight over Swiss Alps',
    category: 'Paragliding',
    city: 'Interlaken',
    country: 'Switzerland',
    cost: '$190',
    duration: '1.5 hours',
    description: 'Experience bird-eye views of Lake Thun and Jungfrau peak with an experienced certified pilot.',
    rating: 4.9,
  },
  {
    id: 'act-2',
    type: 'activity',
    name: 'Coastal Cliff Paragliding & HD Footage',
    category: 'Paragliding',
    city: 'Lima',
    country: 'Peru',
    cost: '$85',
    duration: '45 mins',
    description: 'Soar above the Miraflores cliffs and Pacific shoreline with thermal soaring specialists.',
    rating: 4.7,
  },
  {
    id: 'act-3',
    type: 'activity',
    name: 'Sunset Paragliding Adventure over Oludeniz Lagoon',
    category: 'Paragliding',
    city: 'Fethiye',
    country: 'Turkey',
    cost: '$140',
    duration: '2 hours',
    description: 'Launch from Babadag Mountain at 6,000 ft and touch down softly on the white sands of the Blue Lagoon.',
    rating: 4.9,
  },
  {
    id: 'dest-1',
    type: 'destination',
    name: 'Interlaken',
    country: 'Switzerland',
    region: 'Bernese Oberland',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=400&auto=format&fit=crop',
    description: 'Renowned adventure sports hub situated between Lake Thun and Lake Brienz.',
    popularActivitiesCount: 18,
  },
  {
    id: 'act-4',
    type: 'activity',
    name: 'Arashiyama Bamboo Grove & Tenryu-ji Tour',
    category: 'Sightseeing',
    city: 'Kyoto',
    country: 'Japan',
    cost: '$45',
    duration: '3 hours',
    description: 'Guided morning walk through iconic bamboo paths and historic Zen UNESCO temples.',
    rating: 4.8,
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState('Paragliding');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const filteredResults = useMemo(() => {
    return mockData.filter((item) => {
      const targetText =
        item.type === 'activity'
          ? `${item.name} ${item.category} ${item.city} ${item.country}`
          : `${item.name} ${item.country} ${item.region}`;

      return targetText.toLowerCase().includes(query.toLowerCase());
    });
  }, [query]);

  return (
    <div className="space-y-6 pb-10">
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        selectedGroup={selectedGroup}
        onGroupChange={setSelectedGroup}
      />
      <SearchResults results={filteredResults} />
    </div>
  );
}