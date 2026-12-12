
import React from "react";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Droplets,
} from "lucide-react";

const ReportStats = ({ readings }) => {
  const values = readings
    .map((reading) => Number(reading.glucose_value))
    .filter((value) => Number.isFinite(value));

  const total = values.length;

  const average = total
    ? Math.round(values.reduce((sum, value) => sum + value, 0) / total)
    : 0;

  const highest = total ? Math.max(...values) : 0;
  const lowest = total ? Math.min(...values) : 0;

  const stats = [
    {
      title: "Total Readings",
      value: total,
      unit: "Readings",
      icon: Activity,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Average Glucose",
      value: average,
      unit: "mg/dL",
      icon: Droplets,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Highest Reading",
      value: highest,
      unit: "mg/dL",
      icon: TrendingUp,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      title: "Lowest Reading",
      value: lowest,
      unit: "mg/dL",
      icon: TrendingDown,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                {stat.title}
              </p>

              <div className={`rounded-xl p-3 ${stat.bg}`}>
                <Icon size={21} className={stat.color} />
              </div>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-gray-900">
                {stat.value}
              </h2>

              <span className="text-xs text-gray-500">
                {stat.unit}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReportStats;
