import React, { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

import ReportFilters from "../components/Reports/ReportFilters";
import ReportStats from "../components/Reports/ReportStats";
import GlucoseTrendChart from "../components/Reports/GlucoseTrendChart";

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const Reports = () => {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [reportType, setReportType] = useState("daily");
  const [selectedDate, setSelectedDate] = useState(getLocalDate());
  const [selectedMonth, setSelectedMonth] = useState(
    getLocalDate().slice(0, 7),
  );

  useEffect(() => {
    const fetchReadings = async () => {
      try {
        const response = await api.get("/readings");
        setReadings(
          Array.isArray(response.data)
            ? response.data
            : response.data.readings || [],
        );
      } catch (error) {
        toast.error("Failed to fetch readings");
      } finally {
        setLoading(false);
      }
    };

    fetchReadings();
  }, []);

  const filteredReadings = useMemo(() => {
    const today = getLocalDate();
    const currentMonth = today.slice(0, 7);

    return readings
      .filter((reading) => {
        const readingDate = String(reading.reading_date).slice(0, 10);

        if (reportType === "daily") {
          return readingDate === selectedDate;
        }

        if (reportType === "mtd") {
          return readingDate >= `${currentMonth}-01` && readingDate <= today;
        }

        if (reportType === "monthly") {
          return readingDate.startsWith(selectedMonth);
        }

        return true;
      })
      .sort((a, b) => {
        const dateA = new Date(a.reading_date).getTime();
        const dateB = new Date(b.reading_date).getTime();
        return dateA - dateB;
      });
  }, [readings, reportType, selectedDate, selectedMonth]);

  return (
    <div className="ml-60 min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="mt-1 text-sm text-gray-500">
            Track and analyze your blood glucose readings.
          </p>
        </div>

        <ReportFilters
          reportType={reportType}
          setReportType={setReportType}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />

        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
          </div>
        ) : (
          <>
            <ReportStats readings={filteredReadings} />

            <GlucoseTrendChart readings={filteredReadings} />
          </>
        )}
      </div>
    </div>
  );
};

export default Reports;
