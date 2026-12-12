import React from "react";
import { Activity, TrendingUp, TrendingDown, Droplets } from "lucide-react";

const ReportStats = ({ stats = {} }) => {
  const {
    totalReadings = 0,
    averageGlucose = 0,
    highestGlucose = 0,
    lowestGlucose = 0,
  } = stats;

  const statCards = [
    {
      title: "Total Readings",
      value: totalReadings,
      unit: "Readings",
      icon: Activity,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Average Glucose",
      value: averageGlucose,
      unit: "mg/dL",
      icon: Droplets,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Highest Reading",
      value: highestGlucose,
      unit: "mg/dL",
      icon: TrendingUp,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      title: "Lowest Reading",
      value: lowestGlucose,
      unit: "mg/dL",
      icon: TrendingDown,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statCards.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">{stat.title}</p>

              <div className={`rounded-xl p-3 ${stat.bg}`}>
                <Icon size={21} className={stat.color} />
              </div>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-gray-900">{stat.value}</h2>

              <span className="text-xs text-gray-500">{stat.unit}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReportStats;
