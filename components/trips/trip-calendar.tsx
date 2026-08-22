"use client";

import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Search, Filter, ArrowUpDown, Layers } from "lucide-react";

export interface CalendarTrip {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  color?: string;
}

interface TripCalendarProps {
  trips?: CalendarTrip[];
  onSelectTrip?: (tripId: string) => void;
}

export function TripCalendar({ trips = [], onSelectTrip }: TripCalendarProps) {
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2024, 0, 1));
  const [searchQuery, setSearchQuery] = useState("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString("default", { month: "long" });

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) =>
      trip.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [trips, searchQuery]);

  const getTripsForDay = (day: number) => {
    const targetDate = new Date(year, month, day);
    targetDate.setHours(0, 0, 0, 0);

    return filteredTrips.filter((trip) => {
      const start = new Date(trip.startDate);
      const end = new Date(trip.endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);
      return targetDate >= start && targetDate <= end;
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 space-y-6 text-slate-800">
      {/* Top Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search bar ......"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-300 bg-white text-slate-900 rounded-md text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500 shadow-sm"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end text-slate-700">
          <button className="inline-flex items-center justify-center px-3 py-2 border border-slate-300 bg-white rounded-md text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <Layers className="mr-1.5 h-4 w-4 text-slate-500" /> Group by
          </button>
          <button className="inline-flex items-center justify-center px-3 py-2 border border-slate-300 bg-white rounded-md text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <Filter className="mr-1.5 h-4 w-4 text-slate-500" /> Filter
          </button>
          <button className="inline-flex items-center justify-center px-3 py-2 border border-slate-300 bg-white rounded-md text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <ArrowUpDown className="mr-1.5 h-4 w-4 text-slate-500" /> Sort by...
          </button>
        </div>
      </div>

      {/* Screen Title & Month Navigation */}
      <div className="text-center space-y-3 pt-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Calendar View
        </h2>
        <div className="flex items-center justify-center gap-8">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-700"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <span className="text-xl font-bold tracking-wide min-w-[180px] text-slate-900">
            {monthName} {year}
          </span>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-700"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center text-xs font-semibold uppercase text-slate-600 tracking-wider">
          {daysOfWeek.map((day) => (
            <div key={day} className="py-3 border-r border-slate-200 last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Days Matrix */}
        <div className="grid grid-cols-7 auto-rows-[115px] text-sm">
          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <div
              key={`empty-${index}`}
              className="border-b border-r border-slate-200 bg-slate-50/50"
            />
          ))}

          {Array.from({ length: daysInMonth }).map((_, index) => {
            const dayNum = index + 1;
            const dayTrips = getTripsForDay(dayNum);

            return (
              <div
                key={dayNum}
                className="border-b border-r border-slate-200 p-2 flex flex-col justify-between hover:bg-slate-50/80 transition-colors bg-white"
              >
                <span className="text-xs font-semibold text-slate-600 self-start">
                  {dayNum}
                </span>

                <div className="space-y-1 w-full overflow-hidden">
                  {dayTrips.map((trip) => (
                    <div
                      key={trip.id}
                      onClick={() => onSelectTrip?.(trip.id)}
                      className="cursor-pointer truncate rounded border border-slate-300/60 px-2 py-1 text-[11px] font-medium tracking-wide bg-slate-100 hover:bg-slate-200 text-slate-800 shadow-xs transition-colors"
                      title={trip.title}
                    >
                      {trip.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}