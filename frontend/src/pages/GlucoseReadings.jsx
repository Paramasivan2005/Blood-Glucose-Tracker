import React, { useState, useEffect, useCallback, useRef } from "react";
import api from "../services/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Plus,
  Search,
  CalendarDays,
  Droplets,
  Eye,
  Pencil,
  Trash2,
  X,
  Save,
  LoaderCircle,
} from "lucide-react";

const GlucoseReadings = () => {
  const { accessToken, loading: authLoading } = useAuth();

  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // CRUD states
  const [selectedReading, setSelectedReading] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [readingToDelete, setReadingToDelete] = useState(null);

  const [editForm, setEditForm] = useState({
    glucose_value: "",
    time_slot: "",
    notes: "",
  });

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const observerRef = useRef(null);
  const fetchingRef = useRef(false);

  const LIMIT = 12;

  // Initial API request
  const fetchReading = async () => {
    try {
      setLoading(true);

      const response = await api.get("/readings", {
        params: {
          limit: LIMIT,
          offset: 0,
        },
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response.data.success) {
        setReadings(response.data.readings);
        setOffset(response.data.nextOffset);
        setHasMore(response.data.hasMore);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch Readings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;

    if (!accessToken) {
      setLoading(false);
      return;
    }

    fetchReading();
  }, [authLoading, accessToken]);

  const formatDate = (date) => {
    if (!date) return "--";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const formatTime = (date) => {
    if (!date) return "--";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    });
  };

  // Infinite scroll
  const fetchMoreReadings = useCallback(async () => {
    if (!hasMore || fetchingRef.current || !accessToken) return;

    try {
      fetchingRef.current = true;
      setLoadingMore(true);

      const response = await api.get("/readings", {
        params: {
          limit: LIMIT,
          offset: offset,
        },
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response.data.success) {
        setReadings((prev) => [...prev, ...response.data.readings]);

        setOffset(response.data.nextOffset);
        setHasMore(response.data.hasMore);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load more readings",
      );
    } finally {
      fetchingRef.current = false;
      setLoadingMore(false);
    }
  }, [offset, hasMore, accessToken]);

  useEffect(() => {
    const target = observerRef.current;

    if (!target || !hasMore || loading || loadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchMoreReadings();
        }
      },
      {
        rootMargin: "100px",
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [hasMore, loading, loadingMore, fetchMoreReadings]);

  // Reading helpers
  const getReadingType = (slot) => {
    const types = {
      morning: "Morning",
      after_breakfast: "After Breakfast",
      after_lunch: "After Lunch",
      after_dinner: "After Dinner",
    };

    return types[slot] || slot;
  };

  const getReadingStatus = (value) => {
    const glucoseValue = Number(value);

    if (glucoseValue > 140) {
      return "High";
    }

    return "Normal";
  };

  // VIEW Reading
  const viewReading = (reading) => {
    setSelectedReading(reading);
    setShowViewModal(true);
  };

  // EDIT Reading
  const editReading = (reading) => {
    setSelectedReading(reading);

    setEditForm({
      glucose_value: reading.glucose_value,
      time_slot: reading.time_slot,
      notes: reading.notes || "",
    });

    setShowEditModal(true);
  };

  // Update form values
  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SAVE Updated Reading
  const handleUpdateReading = async (e) => {
    e.preventDefault();

    if (!selectedReading) return;

    try {
      setSaving(true);

      const response = await api.put(
        `/readings/${selectedReading.id}`,
        {
          glucose_value: Number(editForm.glucose_value),
          time_slot: editForm.time_slot,
          notes: editForm.notes,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      const updatedReading = response.data.reading;

      setReadings((prev) =>
        prev.map((reading) =>
          reading.id === updatedReading.id ? updatedReading : reading,
        ),
      );

      toast.success("Reading updated successfully!");

      setShowEditModal(false);
      setSelectedReading(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update reading");
    } finally {
      setSaving(false);
    }
  };

  // DELETE Reading
  const confirmDelete = (reading) => {
    setReadingToDelete(reading);
    setShowDeleteModal(true);
  };

  const deleteReading = async () => {
    if (!readingToDelete) return;

    const id = readingToDelete.id;

    try {
      setDeletingId(id);

      await api.delete(`/readings/${id}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      setReadings((prev) => prev.filter((reading) => reading.id !== id));

      toast.success("Reading deleted successfully!");

      setShowDeleteModal(false);
      setReadingToDelete(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete reading");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredReadings = readings.filter((reading) => {
    const type = getReadingType(reading.time_slot);
    const value = Number(reading.glucose_value);

    const matchesSearch =
      type.toLowerCase().includes(search.toLowerCase()) ||
      (reading.notes || "").toLowerCase().includes(search.toLowerCase()) ||
      value.toString().includes(search);

    const matchesFilter = filter === "All" || type === filter;

    return matchesSearch && matchesFilter;
  });

  // Initial loading screen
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
            Loading Your Readings
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Fetching your glucose history. Please wait...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="md:ml-46 lg:ml-61 min-h-screen space-y-6 bg-gray-50 p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Glucose Readings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Track and manage your blood glucose history.
          </p>
        </div>

        <Link
          to="/add-reading"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
        >
          <Plus size={18} />
          Add Reading
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Readings</p>
            <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
              <Droplets size={20} />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {readings.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Latest Reading</p>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {readings.length ? `${readings[0].glucose_value} mg/dL` : "--"}
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Normal Readings</p>
          <h2 className="mt-3 text-2xl font-bold text-green-600">
            {
              readings.filter(
                (r) => getReadingStatus(r.glucose_value) === "Normal",
              ).length
            }
          </h2>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search readings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            />
          </div>

          <div className="relative md:w-52">
            <CalendarDays
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-purple-500"
            >
              <option value="All">All Types</option>
              <option value="Morning">Morning</option>
              <option value="After Breakfast">After Breakfast</option>
              <option value="After Lunch">After Lunch</option>
              <option value="After Dinner">After Dinner</option>
            </select>
          </div>
        </div>
      </div>

      {/* Readings Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="font-semibold text-gray-800">Reading History</h2>
          <p className="mt-1 text-xs text-gray-500">
            {filteredReadings.length} records found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Glucose Level</th>
                <th className="px-6 py-4 font-semibold">Date & Time</th>
                <th className="px-6 py-4 font-semibold">Reading Type</th>
                <th className="px-6 py-4 font-semibold">Notes</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredReadings.map((reading) => (
                <tr key={reading.id} className="transition hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-800">
                      {reading.glucose_value}
                    </span>
                    <span className="ml-1 text-xs text-gray-400">mg/dL</span>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-700">
                      {formatDate(reading.reading_date)}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {formatTime(reading.created_at)}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-medium text-purple-700">
                      {getReadingType(reading.time_slot)}
                    </span>
                  </td>

                  <td className="max-w-45 truncate px-6 py-4 text-sm text-gray-500">
                    {reading.notes || "--"}
                  </td>

                  <td className="px-6 py-4">
                    {getReadingStatus(reading.glucose_value) === "High" ? (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                        High
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        Normal
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        title="View"
                        onClick={() => viewReading(reading)}
                        className="text-gray-400 cursor-pointer transition hover:text-purple-600"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        type="button"
                        title="Edit"
                        onClick={() => editReading(reading)}
                        className="text-gray-400 cursor-pointer transition hover:text-blue-600"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        type="button"
                        title="Delete"
                        onClick={() => confirmDelete(reading)}
                        className="text-gray-400 cursor-pointer transition hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredReadings.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <Droplets className="mx-auto text-gray-300" size={32} />
                    <p className="mt-3 text-sm font-medium text-gray-600">
                      No readings found
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Infinite Scroll Observer */}
          {!loading && hasMore && (
            <div
              ref={observerRef}
              className="py-6 text-center text-sm text-gray-500"
            >
              {loadingMore ? "Loading more readings..." : "Scroll to load more"}
            </div>
          )}

          {/* End of Records */}
          {!loading && !hasMore && readings.length > 0 && (
            <div className="py-6 text-center text-sm text-gray-400">
              You have reached the end of your readings.
            </div>
          )}
        </div>
      </div>

      {/* VIEW MODAL */}
      {showViewModal && selectedReading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Reading Details
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowViewModal(false);
                  setSelectedReading(null);
                }}
                className="text-gray-400 cursor-pointer transition hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-purple-50 p-4">
                <p className="text-sm text-gray-500">Glucose Level</p>
                <p className="mt-1 text-2xl font-bold text-purple-700">
                  {selectedReading.glucose_value} mg/dL
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400">Reading Date</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {formatDate(selectedReading.reading_date)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Reading Time</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {formatTime(selectedReading.created_at)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Reading Type</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {getReadingType(selectedReading.time_slot)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Status</p>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      getReadingStatus(selectedReading.glucose_value) === "High"
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {getReadingStatus(selectedReading.glucose_value)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-400">Notes</p>
                <p className="mt-1 rounded-xl bg-gray-50 p-3 text-sm text-gray-700">
                  {selectedReading.notes || "No notes added"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowViewModal(false);
                setSelectedReading(null);
              }}
              className="cursor-pointer mt-6 w-full rounded-xl bg-purple-600 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {showEditModal && selectedReading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Edit Reading
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedReading(null);
                }}
                disabled={saving}
                className="text-gray-400 cursor-pointer transition hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdateReading} className="space-y-5">
              {/* Glucose Value */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Glucose Level (mg/dL)
                </label>

                <input
                  type="number"
                  name="glucose_value"
                  value={editForm.glucose_value}
                  onChange={handleEditChange}
                  min="40"
                  max="600"
                  step="1"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              {/* Reading Type */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Reading Type
                </label>

                <select
                  name="time_slot"
                  value={editForm.time_slot}
                  onChange={handleEditChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500"
                >
                  <option value="morning">Morning</option>
                  <option value="after_breakfast">After Breakfast</option>
                  <option value="after_lunch">After Lunch</option>
                  <option value="after_dinner">After Dinner</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={editForm.notes}
                  onChange={handleEditChange}
                  rows="3"
                  placeholder="Enter your notes..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedReading(null);
                  }}
                  className="cursor-pointer flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="cursor-pointer flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={17} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && readingToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
            {/* Delete Icon */}
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Trash2 size={26} />
            </div>

            {/* Heading */}
            <h2 className="mt-5 text-lg font-semibold text-gray-800">
              Delete Reading?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Are you sure you want to delete this reading? This action cannot
              be undone.
            </p>

            {/* Reading Details */}
            <div className="mt-4 rounded-xl bg-gray-50 p-3">
              <p className="text-xl font-bold text-gray-800">
                {readingToDelete.glucose_value} mg/dL
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {getReadingType(readingToDelete.time_slot)} ·{" "}
                {formatDate(readingToDelete.reading_date)}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={deletingId !== null}
                onClick={() => {
                  setShowDeleteModal(false);
                  setReadingToDelete(null);
                }}
                className="cursor-pointer flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deletingId !== null}
                onClick={deleteReading}
                className="cursor-pointer flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deletingId !== null ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlucoseReadings;
