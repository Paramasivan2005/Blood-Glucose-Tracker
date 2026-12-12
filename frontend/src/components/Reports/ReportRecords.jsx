import React from "react";
import { Download } from "lucide-react";

const ReportRecords = ({
  readings = [],
  reportType,
  selectedDate,
  selectedMonth,
}) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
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

  const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  const handleDownload = () => {
    const headers = [
      "Date",
      "Time",
      "Glucose Value (mg/dL)",
      "Meal Type",
      "Status",
      "Notes",
    ];

    const rows = readings.map((reading) => [
      formatDate(reading.reading_date),
      formatTime(reading.created_at),
      reading.glucose_value,
      formatMealType(reading.time_slot),
      getStatus(Number(reading.glucose_value)).label,
      reading.notes || "--",
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const fileName =
      reportType === "daily"
        ? `glucose-report-${selectedDate}`
        : reportType === "monthly"
          ? `glucose-report-${selectedMonth}`
          : "glucose-report-mtd";

    link.href = url;
    link.download = `${fileName}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Reading Records</h2>

          <p className="mt-1 text-sm text-gray-500">
            Detailed glucose measurements for the selected period
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={readings.length === 0}
          className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <Download size={17} />
          Download CSV
        </button>
      </div>

      <div className="flex items-center justify-between px-5 py-4 sm:px-6">
        <p className="text-sm text-gray-600">Total records</p>

        <p className="text-sm font-bold text-purple-700">{readings.length}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-175 text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-4 font-semibold">Date & Time</th>
              <th className="px-6 py-4 font-semibold">Glucose</th>
              <th className="px-6 py-4 font-semibold">Meal Type</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Notes</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {readings.length > 0 ? (
              readings.map((reading) => {
                const status = getStatus(Number(reading.glucose_value));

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

                    <td className="max-w-48 px-6 py-4 text-sm text-gray-600">
                      {reading.notes || "--"}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-12 text-center text-sm text-gray-500"
                >
                  No reading records available for this period.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportRecords;
