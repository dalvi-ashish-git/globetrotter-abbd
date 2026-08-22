'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TripSectionCard, SectionData } from './trip-section';

interface ItineraryBuilderProps {
  tripId: string;
}

export function ItineraryBuilder({ tripId }: ItineraryBuilderProps) {
  const [sections, setSections] = useState<SectionData[]>([
    {
      id: 'sec-1',
      title: 'Arrival & Hotel Check-in',
      description: 'Flight landing at 10:00 AM. Check in at Grand Central Hotel and rest.',
      startDate: '2026-06-01',
      endDate: '2026-06-03',
      budget: '600',
    },
    {
      id: 'sec-2',
      title: 'City Exploration & Tours',
      description: 'Guided historical walking tour, museum visits, and traditional dinner.',
      startDate: '2026-06-04',
      endDate: '2026-06-06',
      budget: '450',
    },
    {
      id: 'sec-3',
      title: 'Outdoor Adventure & Day Trip',
      description: 'Paragliding session and lakeside picnic excursion.',
      startDate: '2026-06-07',
      endDate: '2026-06-09',
      budget: '500',
    },
  ]);

  const handleAddSection = () => {
    const newSection: SectionData = {
      id: `sec-${Date.now()}`,
      title: `Stop ${sections.length + 1}`,
      description: '',
      startDate: '',
      endDate: '',
      budget: '0',
    };
    setSections([...sections, newSection]);
  };

  const handleUpdateSection = (id: string, updated: Partial<SectionData>) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, ...updated } : s)));
  };

  const handleRemoveSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Build Itinerary</h1>
          <p className="text-xs text-slate-500">Configure your travel segments, timeline dates, and budgets.</p>
        </div>
        <Link
          href={`/trips/${tripId}/itinerary`}
          className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          View Full Itinerary →
        </Link>
      </div>

      <div className="space-y-4">
        {sections.map((section, index) => (
          <TripSectionCard
            key={section.id}
            sectionIndex={index}
            section={section}
            onUpdate={handleUpdateSection}
            onRemove={handleRemoveSection}
          />
        ))}
      </div>

      {/* Add Section Button matching Wireframe */}
      <button
        type="button"
        onClick={handleAddSection}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white py-4 text-sm font-bold text-slate-700 shadow-sm transition hover:border-emerald-500 hover:bg-emerald-50/40 hover:text-emerald-700"
      >
        <span className="text-lg font-bold">+</span> Add another Section
      </button>
    </div>
  );
}