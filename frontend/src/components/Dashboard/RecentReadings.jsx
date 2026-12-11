import React from "react";

const readings = [
  {
    time: "08:00 AM",
    date: "Today",
    value: 95,
    type: "Fasting",
    status: "In Range",
  },
  {
    time: "10:30 AM",
    date: "Today",
    value: 125,
    type: "After Breakfast",
    status: "In Range",
  },
  {
    time: "02:00 PM",
    date: "Today",
    value: 145,
    type: "After Lunch",
    status: "In Range",
  },
  {
    time: "06:00 PM",
    date: "Yesterday",
    value: 108,
    type: "Before Dinner",
    status: "In Range",
  },
];

const RecentReadings = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Recent Readings
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your latest glucose measurements
          </p>
        </div>

        <button className="text-sm font-semibold text-purple-600 transition hover:text-purple-800">
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-150 text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-4 font-semibold">
                Date & Time
              </th>

              <th className="px-6 py-4 font-semibold">
                Reading
              </th>

              <th className="px-6 py-4 font-semibold">
                Meal Type
              </th>

              <th className="px-6 py-4 font-semibold">
                Status
              </th>

              <th className="px-6 py-4 font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {readings.map((reading, index) => (
              <tr
                key={index}
                className="transition hover:bg-gray-50"
              >
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-gray-900">
                    {reading.date}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {reading.time}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <span className="font-semibold text-gray-900">
                    {reading.value}
                  </span>

                  <span className="ml-1 text-xs text-gray-500">
                    mg/dL
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {reading.type}
                </td>

                <td className="px-6 py-4">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    {reading.status}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <button className="text-sm font-medium text-purple-600 transition hover:text-purple-800">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentReadings;