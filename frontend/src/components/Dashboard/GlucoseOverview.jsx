import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const GlucoseOverview = ({ data = [] }) => {
  const [selectedRange, setSelectedRange] = useState("today");

  // Get today's date in local YYYY-MM-DD format
  const today = [
    new Date().getFullYear(),
    String(new Date().getMonth() + 1).padStart(2, "0"),
    String(new Date().getDate()).padStart(2, "0"),
  ].join("-");

  // Filter chart data based on selected range
  const filteredData = data.filter((reading) => {
    if (selectedRange === "today") {
      return reading.reading_date === today;
    }

    const days = selectedRange === "7days" ? 7 : 30;

    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    startDate.setDate(startDate.getDate() - (days - 1));

    const readingDate = new Date(`${reading.reading_date}T00:00:00`);

    return readingDate >= startDate;
  });

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) {
      return null;
    }

    const reading = payload[0].payload;

    const formattedSlot = reading.time_slot
      .replaceAll("_", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return (
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
        <p className="text-sm font-semibold text-gray-800">
          {reading.date_label}
        </p>

        <p className="mt-1 text-xs text-gray-500">
          Time: {reading.reading_time}
        </p>

        <p className="mt-1 text-xs text-gray-500">Slot: {formattedSlot}</p>

        <p className="mt-2 text-sm font-bold text-purple-600">
          {reading.glucose} mg/dL
        </p>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Glucose Overview</h2>

          <p className="mt-1 text-sm text-gray-500">
            Your glucose readings over time
          </p>
        </div>

        <select
          value={selectedRange}
          onChange={(e) => setSelectedRange(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        >
          <option value="today">Today</option>
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
        </select>
      </div>

      {filteredData.length > 0 ? (
        <div className="mt-8 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={filteredData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                className="stroke-gray-200"
              />

              <XAxis
                dataKey={
                  selectedRange === "today" ? "reading_time" : "date_label"
                }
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

              <Tooltip content={<CustomTooltip />} />

              <Line
                type="monotone"
                dataKey="glucose"
                stroke="#9333ea"
                strokeWidth={3}
                dot={{
                  fill: "#9333ea",
                  stroke: "#9333ea",
                  strokeWidth: 2,
                  r: 4,
                }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="mt-8 flex h-72 flex-col items-center justify-center rounded-xl bg-gray-50">
          <p className="text-base font-semibold text-gray-700">
            No glucose readings yet
          </p>

          <p className="mt-2 text-center text-sm text-gray-500">
            Add readings to see your glucose overview for this period.
          </p>
        </div>
      )}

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
