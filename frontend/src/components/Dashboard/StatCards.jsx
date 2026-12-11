import React from "react";
import {
  Activity,
  Droplet,
  TrendingUp,
  Clock,
} from "lucide-react";

const statCards = [
  {
    title: "Average Glucose",
    value: "112",
    unit: "mg/dL",
    description: "Today's average",
    icon: Activity,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    change: "+2.5%",
  },
  {
    title: "Total Readings",
    value: "3/4",
    unit: "readings",
    description: "This week",
    icon: Droplet,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    change: "+3 today",
  },
  {
    title: "Time in Range",
    value: "85",
    unit: "%",
    description: "Today's readings",
    icon: TrendingUp,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    change: "Good progress",
  },
  {
    title: "Latest Reading",
    value: "108",
    unit: "mg/dL",
    description: "Today, 6:00 PM",
    icon: Clock,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    change: "Latest entry",
  },
];

const StatCards = () => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {statCards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                {card.title}
              </p>

              <div className={`rounded-xl p-3 ${card.iconBg}`}>
                <Icon size={21} className={card.iconColor} />
              </div>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-gray-900">
                {card.value}
              </h2>

              <span className="text-sm text-gray-500">
                {card.unit}
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              {card.description}
            </p>

            <p className="mt-3 flex items-center gap-1 text-xs font-medium text-green-600">
              <TrendingUp size={14} />
              {card.change}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;