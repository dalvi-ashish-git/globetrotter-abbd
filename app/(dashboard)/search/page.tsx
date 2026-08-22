'use client';

import { useState, useMemo } from 'react';
import { SearchBar } from '@/components/search/search-bar';
import { SearchResults } from '@/components/search/search-results';
import { ActivityItem } from '@/components/search/activity-result';

const mockActivities: ActivityItem[] = [
  {
    id: '1',
    title: 'Tandem Paragliding Flight over Swiss Alps',
    category: 'Paragliding',
    city: 'Interlaken',
    country: 'Switzerland',
    cost: '$190',
    duration: '1.5 hours',
    description: 'Experience bird-eye views of Lake Thun and Jungfrau peak with an experienced certified pilot.',
    rating: 4.9,
  },
  {
    id: '2',
    title: 'Coastal Cliff Paragliding & HD Footage',
    category: 'Paragliding',
    city: 'Lima',
    country: 'Peru',
    cost: '$85',
    duration: '45 mins',
    description: 'Soar above the Miraflores cliffs and Pacific shoreline with thermal soaring specialists.',
    rating: 4.7,
  },
  {
    id: '3',
    title: 'Arashiyama Bamboo Grove & Tenryu-ji Tour',
    category: 'Sightseeing',
    city: 'Kyoto',
    country: 'Japan',
    cost: '$45',
    duration: '3 hours',
    description: 'Guided morning walk through iconic bamboo paths and historic Zen UNESCO temples.',
    rating: 4.8,
  },
  {
    id: '4',
    title: 'Blue Lagoon Geothermal Spa & Retreat',
    category: 'Wellness',
    city: 'Reykjavík',
    country: 'Iceland',
    cost: '$110',
    duration: '4 hours',
    description: 'Relax in mineral-rich volcanic warm waters with silica mud mask and steam room access included.',
    rating: 4.6,
  },
  {
    id: '5',
    title: 'Sunset Paragliding Adventure over Oludeniz Lagoon',
    category: 'Paragliding',
    city: 'Fethiye',
    country: 'Turkey',
    cost: '$140',
    duration: '2 hours',
    description: 'Launch from Babadag Mountain at 6,000 ft and touch down softly on the white sands of the Blue Lagoon.',
    rating: 4.9,
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState('Paragliding');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const filteredResults = useMemo(() => {
    return mockActivities.filter((item) => {
      const matchesText =
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.city.toLowerCase().includes(query.toLowerCase());
      return matchesText;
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