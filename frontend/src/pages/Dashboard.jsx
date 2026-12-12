import React, { useState, useEffect } from "react";
import { Plus, CalendarDays } from "lucide-react";
import StatCards from "../components/dashboard/StatCards";
import GlucoseOverview from "../components/Dashboard/GlucoseOverview";
import WeeklySummary from "../components/Dashboard/WeeklySummary";
import RecentReadings from "../components/Dashboard/RecentReadings";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { accessToken, loading: authLoading } = useAuth();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    if (!accessToken) {
      setLoading(false);
      return;
    }

    const fetchDashboard = async () => {
      try {
        setLoading(true);

        const response = await api.get("/dashboard", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (response.data.success) {
          setDashboardData(response.data);
        }
        console.log("Dashboard API Response:", response.data);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load dashboard",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [accessToken, authLoading]);

  // Loading UI
  if (authLoading || loading) {
    return (
      <div className="md:ml-46 lg:ml-61 flex min-h-screen items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
          <div className="mb-6 flex justify-center gap-2">
            <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600 [animation-delay:-0.3s]" />
            <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600 [animation-delay:-0.15s]" />
            <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600" />
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Loading Your Dashboard
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Fetching your glucose information. Please wait...
          </p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="md:ml-46 lg:ml-61ml-60 flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-sm text-gray-500">Unable to load dashboard data.</p>
      </div>
    );
  }

  return (
    <div className="md:ml-46 lg:ml-61 min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-purple-600">Welcome back!</p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Your Health Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Track your glucose levels and monitor your health.
            </p>
          </div>

          <Link
            to="/add-reading"
            className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-purple-700"
          >
            <Plus size={20} />
            Add Reading
          </Link>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <CalendarDays size={18} />

          <span>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        {/* Statistics */}
        <StatCards
          data={{
            ...dashboardData.today,
            latestReading: dashboardData.latestReading,
          }}
        />

        {/* Glucose Overview and Weekly Summary */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <GlucoseOverview data={dashboardData.chartData} />
          <WeeklySummary data={dashboardData.weekly} />
        </div>

        {/* Recent Readings */}
        <RecentReadings data={dashboardData.recentReadings} />
      </div>
    </div>
  );
};

export default Dashboard;
