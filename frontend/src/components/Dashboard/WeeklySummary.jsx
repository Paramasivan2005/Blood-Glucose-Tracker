import React from "react";
import { Activity } from "lucide-react";

const WeeklySummary = ({ data = {} }) => {
  const {
    averageGlucose = 0,
    timeInRange = 0,
    totalReadings = 0,
    daysTracked = 0,
  } = data;

  return (
    <div className="rounded-2xl bg-linear-to-br from-purple-600 to-indigo-700 p-6 text-white shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Weekly Summary</h2>

        <Activity size={22} />
      </div>

      <p className="mt-8 text-sm text-purple-100">Average glucose level</p>

      <div className="mt-2 flex items-baseline gap-2">
        <h3 className="text-5xl font-bold">{averageGlucose}</h3>

        <span className="text-sm text-purple-100">mg/dL</span>
      </div>

      <div className="mt-6 rounded-xl bg-white/10 p-4">
        <p className="text-sm text-purple-100">Time in range</p>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-green-300 transition-all duration-500"
            style={{
              width: `${timeInRange}%`,
            }}
          />
        </div>

        <p className="mt-2 text-2xl font-bold">{timeInRange}%</p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
        <div>
          <p className="text-xs text-purple-100">Total readings</p>

          <p className="mt-1 text-xl font-bold">{totalReadings}</p>
        </div>

        <div>
          <p className="text-xs text-purple-100">Days tracked</p>

          <p className="mt-1 text-xl font-bold">{daysTracked} / 7</p>
        </div>
      </div>
    </div>
  );
};

export default WeeklySummary;
