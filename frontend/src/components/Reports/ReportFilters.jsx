import React from "react";
import { CalendarDays } from "lucide-react";

const ReportFilters = ({
  reportType,
  setReportType,
  selectedDate,
  setSelectedDate,
  selectedMonth,
  setSelectedMonth,
}) => {
  const today = new Date();
  const currentDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const currentMonth = currentDate.slice(0, 7);

  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:w-64">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Report Type
          </label>

          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
          >
            <option value="daily">Daily Report</option>
            <option value="mtd">Month-to-Date Report</option>
            <option value="monthly">Monthly Report</option>
          </select>
        </div>

        {reportType === "daily" && (
          <div className="w-full md:w-64">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Select Date
            </label>

            <div className="relative">
              <CalendarDays
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-500"
              />

              <input
                type="date"
                value={selectedDate}
                max={currentDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>
          </div>
        )}

        {reportType === "mtd" && (
          <div className="rounded-xl bg-purple-50 px-4 py-3">
            <p className="text-xs font-medium text-purple-600">
              Current Period
            </p>
            <p className="mt-1 text-sm font-semibold text-purple-800">
              1st of this month - Today
            </p>
          </div>
        )}

        {reportType === "monthly" && (
          <div className="w-full md:w-64">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Select Month
            </label>

            <div className="relative">
              <CalendarDays
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-500"
              />

              <input
                type="month"
                value={selectedMonth}
                max={currentMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportFilters;
