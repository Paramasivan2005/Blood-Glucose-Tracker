import React from "react";
import { Link } from "react-router-dom";

const RecentReadings = ({ data = [] }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };
  console.log("Recent Readings JSON:", JSON.stringify(data, null, 2));

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatMealType = (slot) => {
    const mealTypes = {
      morning: "Fasting",
      after_breakfast: "After Breakfast",
      after_lunch: "After Lunch",
      after_dinner: "After Dinner",
    };

    return mealTypes[slot] || slot;
  };

  const getStatus = (value) => {
    if (value < 70) {
      return {
        label: "Below Range",
        className: "bg-red-50 text-red-700",
      };
    }

    if (value > 140) {
      return {
        label: "Above Range",
        className: "bg-orange-50 text-orange-700",
      };
    }

    return {
      label: "In Range",
      className: "bg-green-50 text-green-700",
    };
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Recent Readings</h2>

          <p className="mt-1 text-sm text-gray-500">
            Your latest glucose measurements
          </p>
        </div>

        <Link
          to="/readings"
          className="text-sm font-semibold text-purple-600 transition hover:text-purple-800"
        >
          View all
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-150 text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-4 font-semibold">Date & Time</th>

              <th className="px-6 py-4 font-semibold">Reading</th>

              <th className="px-6 py-4 font-semibold">Meal Type</th>

              <th className="px-6 py-4 font-semibold">Status</th>

              <th className="px-6 py-4 font-semibold">Notes</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {data.length > 0 ? (
              data.map((reading) => {
                const status = getStatus(reading.glucose_value);

                return (
                  <tr key={reading.id} className="transition hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">
                        {formatDate(reading.reading_date)}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {formatTime(reading.created_at)}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">
                        {reading.glucose_value}
                      </span>

                      <span className="ml-1 text-xs text-gray-500">mg/dL</span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatMealType(reading.time_slot)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {reading.notes || "--"}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-10 text-center text-sm text-gray-500"
                >
                  No readings available yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentReadings;
