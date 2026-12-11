import React from "react";
import { Plus, CalendarDays } from "lucide-react";
import StatCards from "../components/dashboard/StatCards";
import GlucoseOverview from "../components/Dashboard/GlucoseOverview";
import WeeklySummary from "../components/Dashboard/WeeklySummary";
import RecentReadings from "../components/Dashboard/RecentReadings";

const Dashboard = () => {
  return (
    <div className="ml-60 min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-purple-600">
              Welcome back!
            </p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Your Health Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Track your glucose levels and monitor your health.
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-purple-700">
            <Plus size={20} />
            Add Reading
          </button>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <CalendarDays size={18} />

          <span>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        {/* Statistics */}
        <StatCards />

        {/* Glucose Overview and Weekly Summary */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <GlucoseOverview />
          <WeeklySummary />
        </div>

        {/* Recent Readings */}
        <RecentReadings />

      </div>
    </div>
  );
};

export default Dashboard;