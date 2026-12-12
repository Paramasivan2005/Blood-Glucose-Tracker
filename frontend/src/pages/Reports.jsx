import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

import ReportFilters from "../components/Reports/ReportFilters";
import ReportStats from "../components/Reports/ReportStats";
import GlucoseTrendChart from "../components/Reports/GlucoseTrendChart";
import ReportRecords from "../components/Reports/ReportRecords";

const getLocalDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const Reports = () => {
  const [readings, setReadings] = useState([]);
  const [stats, setStats] = useState({
    totalReadings: 0,
    averageGlucose: 0,
    highestGlucose: 0,
    lowestGlucose: 0,
  });

  const [loading, setLoading] = useState(true);

  const [reportType, setReportType] = useState("daily");
  const [selectedDate, setSelectedDate] = useState(getLocalDate());
  const [selectedMonth, setSelectedMonth] = useState(
    getLocalDate().slice(0, 7),
  );

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);

        const params = {
          type: reportType,
        };

        if (reportType === "daily") {
          params.date = selectedDate;
        }

        if (reportType === "monthly") {
          params.month = selectedMonth;
        }

        const response = await api.get("/reports", {
          params,
        });

        if (response.data.success) {
          setReadings(response.data.readings || []);
          setStats(
            response.data.stats || {
              totalReadings: 0,
              averageGlucose: 0,
              highestGlucose: 0,
              lowestGlucose: 0,
            },
          );
        }
      } catch (error) {
        console.error("Fetch Report Error:", error);

        setReadings([]);
        setStats({
          totalReadings: 0,
          averageGlucose: 0,
          highestGlucose: 0,
          lowestGlucose: 0,
        });

        toast.error(error.response?.data?.message || "Failed to fetch report");
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [reportType, selectedDate, selectedMonth]);

  return (
    <div className="md:ml-46 lg:ml-61 min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>

          <p className="mt-1 text-sm text-gray-500">
            Track and analyze your blood glucose readings.
          </p>
        </div>

        {/* Report Filters */}
        <ReportFilters
          reportType={reportType}
          setReportType={setReportType}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />

        {loading ? (
          <div className="flex  items-center justify-center p-8">
            <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
              <div className="mb-6 flex justify-center gap-2">
                <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600 [animation-delay:-0.3s]" />
                <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600 [animation-delay:-0.15s]" />
                <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600" />
              </div>

              <h2 className="text-lg font-semibold text-gray-800">
                Loading Your Reports
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Fetching your Reports information. Please wait...
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Report Statistics */}
            <ReportStats stats={stats} />

            {/* Glucose Trend Chart */}
            <GlucoseTrendChart readings={readings} />

            <ReportRecords
              readings={readings}
              reportType={reportType}
              selectedDate={selectedDate}
              selectedMonth={selectedMonth}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Reports;
