import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const glucoseData = [
  { time: "6 AM", glucose: 95 },
  { time: "8 AM", glucose: 110 },
  { time: "10 AM", glucose: 125 },
  { time: "12 PM", glucose: 115 },
  { time: "2 PM", glucose: 145 },
  { time: "4 PM", glucose: 120 },
  { time: "6 PM", glucose: 108 },
];

const GlucoseOverview = () => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Glucose Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your glucose readings throughout the day
          </p>
        </div>

        <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100">
          <option>Today</option>
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
        </select>
      </div>

      <div className="mt-8 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={glucoseData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              className="stroke-gray-200"
            />

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "currentColor", fontSize: 12 }}
              className="text-gray-400"
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "currentColor", fontSize: 12 }}
              className="text-gray-400"
            />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid var(--color-gray-200)",
                backgroundColor: "var(--color-white)",
              }}
              formatter={(value) => [`${value} mg/dL`, "Glucose"]}
            />

            <Line
              type="monotone"
              dataKey="glucose"
              stroke="currentColor"
              className="text-purple-600"
              strokeWidth={3}
              dot={{
                fill: "currentColor",
                stroke: "currentColor",
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex flex-wrap gap-5 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-purple-600" />
          Glucose Level
        </div>

        <span>Unit: mg/dL</span>
      </div>
    </div>
  );
};

export default GlucoseOverview;