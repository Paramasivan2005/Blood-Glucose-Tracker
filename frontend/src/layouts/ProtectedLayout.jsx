import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NavigationProgress from "../components/NavigationProgress";
import ScrollToTop from "../components/ScrollToTop";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import MobileBottomBar from "../components/MobileBottomBar";

const ProtectedLayout = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
        <div className="mb-5 flex space-x-2">
          <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.3s]" />
          <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]" />
          <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-indigo-500" />
        </div>

        <h2 className="text-lg font-semibold text-gray-800">
          Welcome to Sweety!
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Verifying your session. Please wait...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <ScrollToTop />
      <Sidebar />
      <MobileBottomBar />
      <NavigationProgress />
      <Topbar />
      <Outlet />
    </>
  );
};

export default ProtectedLayout;
