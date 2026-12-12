import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Search,
  UserRound,
  Settings,
  LogOut,
  ChevronDown,
  CheckCheck,
  Check,
  Trash2,
  LoaderCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Topbar = () => {
  const { logout, accessToken } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [profileLoading, setProfileLoading] = useState(true);

  // Notification states
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [notificationError, setNotificationError] = useState("");

  const popupRef = useRef(null);

  // Fetch logged-in user profile
  useEffect(() => {
    const fetchProfile = async () => {
      if (!accessToken) return;

      try {
        setProfileLoading(true);

        const response = await api.get("/auth/profile");

        const profileData =
          response.data.profile || response.data.user || response.data;

        setProfile({
          name: profileData.name || "",
          email: profileData.email || "",
          phone: profileData.phone || "",
        });
      } catch (error) {
        console.error(
          "Failed to fetch profile:",
          error.response?.data || error.message,
        );
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, [accessToken]);

  // Fetch unread notification count
  const fetchUnreadCount = async () => {
    if (!accessToken) return;

    try {
      const response = await api.get("/notifications/unread-count");

      setUnreadCount(response.data.unreadCount || 0);
    } catch (error) {
      console.error(
        "Failed to fetch unread count:",
        error.response?.data || error.message,
      );
    }
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    if (!accessToken) return;

    try {
      setNotificationLoading(true);
      setNotificationError("");

      const response = await api.get("/notifications?limit=10&offset=0");

      setNotifications(response.data.notifications || []);

      await fetchUnreadCount();
    } catch (error) {
      console.error(
        "Failed to fetch notifications:",
        error.response?.data || error.message,
      );

      setNotificationError("Failed to load notifications.");
    } finally {
      setNotificationLoading(false);
    }
  };

  // Load unread count when user is authenticated
  useEffect(() => {
    if (accessToken) {
      fetchUnreadCount();
    } else {
      setNotifications([]);
      setUnreadCount(0);
    }
  }, [accessToken]);

  // Mark individual notification as read
  const markAsRead = async (notificationId) => {
    try {
      await api.patch(`/notifications/${notificationId}/read`);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === notificationId
            ? { ...notification, is_read: true }
            : notification,
        ),
      );

      await fetchUnreadCount();
    } catch (error) {
      console.error(
        "Failed to mark notification as read:",
        error.response?.data || error.message,
      );
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    try {
      await api.patch("/notifications/read-all");

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          is_read: true,
        })),
      );

      setUnreadCount(0);
    } catch (error) {
      console.error(
        "Failed to mark all notifications as read:",
        error.response?.data || error.message,
      );
    }
  };

  // Delete notification
  const deleteNotification = async (notificationId) => {
    try {
      await api.delete(`/notifications/${notificationId}`);

      setNotifications((prev) =>
        prev.filter((notification) => notification.id !== notificationId),
      );

      await fetchUnreadCount();
    } catch (error) {
      console.error(
        "Failed to delete notification:",
        error.response?.data || error.message,
      );
    }
  };

  // Format notification date
  const formatNotificationDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Close popups when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowNotifications(false);
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleNotifications = () => {
    const willOpen = !showNotifications;

    setShowNotifications(willOpen);
    setShowProfile(false);

    if (willOpen) {
      fetchNotifications();
    }
  };

  const toggleProfile = () => {
    setShowProfile((prev) => !prev);
    setShowNotifications(false);
  };

  const userInitial = profile.name ? profile.name.charAt(0).toUpperCase() : "U";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm md:ml-48 md:px-8 lg:ml-64">
      {/* Left Section */}
      <div>
        <h2 className="text-lg font-bold text-slate-800">Health Dashboard</h2>

        <p className="hidden text-xs text-slate-500 sm:block">
          Monitor your health every day
        </p>
      </div>

      {/* Right Section */}
      <div ref={popupRef} className="relative flex items-center gap-3 sm:gap-4">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 lg:flex">
          <Search size={17} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="w-32 bg-transparent text-sm outline-none"
          />
        </div>

        {/* Notification */}
        <div className="relative">
          <button
            onClick={toggleNotifications}
            className="relative rounded-xl p-2 text-slate-600 transition hover:bg-slate-100"
          >
            <Bell size={21} />

            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-14 z-50 w-96 max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl">
              {/* Notification Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                <div>
                  <h3 className="font-semibold text-slate-800">
                    Notifications
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {unreadCount} unread notifications
                  </p>
                </div>

                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="flex items-center gap-1 text-xs font-medium text-cyan-600 transition hover:text-cyan-700"
                  >
                    <CheckCheck size={15} />
                    Mark all read
                  </button>
                )}
              </div>

              {/* Notification List */}
              <div className="max-h-96 overflow-y-auto">
                {notificationLoading ? (
                  <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
                    <LoaderCircle size={18} className="animate-spin" />
                    Loading notifications...
                  </div>
                ) : notificationError ? (
                  <div className="px-4 py-10 text-center text-sm text-red-500">
                    {notificationError}

                    <button
                      onClick={fetchNotifications}
                      className="mt-2 block w-full font-medium text-cyan-600"
                    >
                      Try again
                    </button>
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="px-4 py-10 text-center">
                    <Bell size={30} className="mx-auto mb-2 text-slate-300" />

                    <p className="text-sm font-medium text-slate-600">
                      No notifications yet
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Your notifications will appear here.
                    </p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`border-b border-slate-100 px-4 py-3 transition hover:bg-slate-50 ${
                        !notification.is_read ? "bg-cyan-50/50" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                            notification.is_read
                              ? "bg-slate-300"
                              : "bg-cyan-500"
                          }`}
                        />

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-800">
                            {notification.title}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-slate-600">
                            {notification.message}
                          </p>

                          <p className="mt-2 text-[11px] text-slate-400">
                            {formatNotificationDate(notification.created_at)}
                          </p>

                          <div className="mt-2 flex items-center gap-3">
                            {!notification.is_read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="flex items-center gap-1 text-xs font-medium text-cyan-600 hover:text-cyan-700"
                              >
                                <Check size={13} />
                                Mark as read
                              </button>
                            )}

                            <button
                              onClick={() =>
                                deleteNotification(notification.id)
                              }
                              className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-600"
                            >
                              <Trash2 size={13} />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative border-l border-slate-200 pl-3 sm:pl-4">
          <button
            onClick={toggleProfile}
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-700">
              {profileLoading ? "..." : userInitial}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {profileLoading ? "Loading..." : profile.name || "User"}
              </p>

              <p className="text-xs text-slate-500">Patient</p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition-transform sm:block ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Popup */}
          {showProfile && (
            <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl">
              {/* Profile Details */}
              <div className="border-b border-slate-100 bg-slate-50 px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-700">
                    {userInitial}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {profile.name || "User"}
                    </p>

                    <p className="truncate text-xs text-slate-500">
                      {profile.email}
                    </p>
                  </div>
                </div>

                {profile.phone && (
                  <p className="mt-3 text-xs text-slate-500">
                    Phone: {profile.phone}
                  </p>
                )}
              </div>

              {/* Menu Items */}
              <div className="p-2">
                <Link
                  to="/profile"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-cyan-50 hover:text-cyan-600"
                >
                  <UserRound size={18} />
                  My Profile
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-cyan-50 hover:text-cyan-600"
                >
                  <Settings size={18} />
                  Settings
                </Link>

                <div className="my-2 border-t border-slate-100" />

                <button
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-500 transition hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
