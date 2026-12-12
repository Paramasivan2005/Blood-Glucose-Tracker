import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const GlucoseTrendChart = ({ readings }) => {
  const chartData = readings.map((reading) => {
    const date = String(reading.reading_date).slice(0, 10);

    return {
      date: new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
      glucose: Number(reading.glucose_value),
      time: reading.time || reading.reading_time || "",
    };
  });

  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">Glucose Trend</h2>

        <p className="mt-1 text-sm text-gray-500">
          Your blood glucose level over time
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-72 items-center justify-center">
          <div className="text-center">
            <p className="font-medium text-gray-700">No readings available</p>
            <p className="mt-1 text-sm text-gray-400">
              Add readings to view your glucose trend.
            </p>
          </div>
        </div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E9D5FF"
                vertical={false}
              />

              <XAxis
                dataKey="date"
                tick={{ fill: "#6B7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                domain={["auto", "auto"]}
                tick={{ fill: "#6B7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={45}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E9D5FF",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                }}
                formatter={(value) => [`${value} mg/dL`, "Glucose"]}
                labelStyle={{
                  color: "#374151",
                  fontWeight: 600,
                }}
              />

              <Line
                type="monotone"
                dataKey="glucose"
                stroke="#9333EA"
                strokeWidth={3}
                dot={{
                  r: 4,
                  fill: "#9333EA",
                  stroke: "#FFFFFF",
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 7,
                  fill: "#7E22CE",
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default GlucoseTrendChart;
