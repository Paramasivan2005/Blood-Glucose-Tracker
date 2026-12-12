import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Droplets,
  CalendarDays,
  Clock,
  FileText,
  Save,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../services/api";

const AddReading = () => {
  const navigate = useNavigate();

  // Get current local date and time
  const now = new Date();

  const currentDate = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  const currentTime = [
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
  ].join(":");

  const [formData, setFormData] = useState({
    glucoseLevel: "",
    readingType: "",
    date: currentDate,
    time: currentTime,
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const glucose = Number(formData.glucoseLevel);

    if (
      !formData.glucoseLevel ||
      !Number.isFinite(glucose) ||
      glucose <= 40 ||
      glucose >= 600
    ) {
      toast.error("Enter a valid glucose reading.");
      return;
    }

    if (!formData.readingType) {
      toast.error("Please select a time slot");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        glucose_value: Number(formData.glucoseLevel),
        time_slot: formData.readingType,
        notes: formData.notes,
      };

      console.log("Form Data:", formData);
      console.log("POST Payload:", payload);

      // API integration
      const response = await api.post("/readings", payload);

      if (response.data.success) {
        toast.success("Reading saved successfully!");
        console.log("Glucose Reading:", formData);
        navigate("/readings");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to add reading..Please try again",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-purple-100 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-100";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="md:ml-46 lg:ml-61 min-h-screen bg-white p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/readings"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-purple-600"
        >
          <ArrowLeft size={18} />
          Back to Readings
        </Link>

        <h1 className="text-2xl font-bold text-gray-900">
          Add Glucose Reading
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Record your blood glucose level and keep track of your health.
        </p>
      </div>

      <div className="mx-auto max-w-3xl">
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-lg shadow-purple-100/40"
        >
          {/* Form Header */}
          <div className="border-b border-purple-100 bg-purple-50 px-6 py-7">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-purple-600 p-3 text-white shadow-md shadow-purple-200">
                <Droplets size={26} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Reading Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter your glucose measurement details.
                </p>
              </div>
            </div>
          </div>

          {/* Form Body */}
          <div className="space-y-6 p-6 md:p-8">
            {/* Glucose Level */}
            <div>
              <label className={labelClass}>Glucose Level</label>

              <div className="relative">
                <Droplets
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500"
                />

                <input
                  type="number"
                  name="glucoseLevel"
                  value={formData.glucoseLevel}
                  onChange={handleChange}
                  placeholder="Enter glucose level"
                  min="40"
                  max="600"
                  required
                  className={`${inputClass} pl-11 pr-20`}
                />

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-purple-500">
                  mg/dL
                </span>
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Enter the value displayed on your glucose meter.
              </p>
            </div>

            {/* Reading Type */}
            <div>
              <label className={labelClass}>Reading Type</label>

              <select
                name="readingType"
                value={formData.readingType}
                onChange={handleChange}
                className={`${inputClass} cursor-default`}
              >
                <option value="">Select time slot</option>
                <option value="morning">Morning</option>
                <option value="after_breakfast">After Breakfast</option>
                <option value="after_lunch">After Lunch</option>
                <option value="after_dinner">After Dinner</option>
              </select>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Date */}
              <div>
                <label className={labelClass}>Date</label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500"
                  />

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    readOnly
                    className={`${inputClass} cursor-default bg-purple-50 pl-11`}
                  />
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Automatically set to today.
                </p>
              </div>

              {/* Time */}
              <div>
                <label className={labelClass}>Time</label>

                <div className="relative">
                  <Clock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500"
                  />

                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    readOnly
                    className={`${inputClass} cursor-default bg-purple-50 pl-11`}
                  />
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Automatically set to current time.
                </p>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className={labelClass}>
                Notes{" "}
                <span className="font-normal text-gray-400">(Optional)</span>
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-purple-500"
                />

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  maxLength={500}
                  placeholder="Add any additional notes..."
                  className={`${inputClass} resize-none pl-11`}
                />
              </div>

              <p className="mt-2 text-right text-xs text-gray-400">
                {formData.notes.length}/500 characters
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse justify-end gap-3 border-t border-purple-100 bg-purple-50/50 p-6 sm:flex-row">
            <Link
              to="/readings"
              className="rounded-xl border border-purple-200 bg-white px-7 py-3 text-center text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Reading"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddReading;
