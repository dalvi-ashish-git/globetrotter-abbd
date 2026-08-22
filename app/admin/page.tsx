"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityChart } from "@/components/admin/activity-chart";
import { TripsChart } from "@/components/admin/trips-chart";
import { UsersChart } from "@/components/admin/users-chart";
import { AnalyticsCard } from "@/components/admin/analytics-card";
import { Search, Filter, SlidersHorizontal, Layers } from "lucide-react";

type AdminTab = "users" | "cities" | "activities" | "analytics";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("analytics");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Search & Action Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users, cities, activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Layers className="h-4 w-4" /> Group by
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" /> Sort by...
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Button
          variant={activeTab === "users" ? "default" : "outline"}
          onClick={() => setActiveTab("users")}
          className="w-full"
        >
          Manage Users
        </Button>
        <Button
          variant={activeTab === "cities" ? "default" : "outline"}
          onClick={() => setActiveTab("cities")}
          className="w-full"
        >
          Popular Cities
        </Button>
        <Button
          variant={activeTab === "activities" ? "default" : "outline"}
          onClick={() => setActiveTab("activities")}
          className="w-full"
        >
          Popular Activities
        </Button>
        <Button
          variant={activeTab === "analytics" ? "default" : "outline"}
          onClick={() => setActiveTab("analytics")}
          className="w-full"
        >
          User Trends and Analytics
        </Button>
      </div>

      {/* Main Tab Views */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          {/* Quick Metrics */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <AnalyticsCard title="Total Users" value="1,248" change="+12.5%" />
            <AnalyticsCard title="Active Trips" value="432" change="+8.2%" />
            <AnalyticsCard title="Popular Destination" value="Tokyo" />
            <AnalyticsCard title="Top Activity" value="City Tours" />
          </div>

          {/* Charts Display */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>User Growth Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <UsersChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Activity Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ActivityChart />
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Trips Created Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <TripsChart />
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Additional tab views (Manage Users, Popular Cities, Popular Activities) render here */}
    </div>
  );
}