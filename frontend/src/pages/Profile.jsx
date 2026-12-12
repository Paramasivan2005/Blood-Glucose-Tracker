import React, { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Pencil,
  Save,
  X,
  LoaderCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../services/api";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/auth/profile");
        const user = response.data.user;

        setProfile({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
        });

        setFormData({
          name: user.name || "",
          phone: user.phone || "",
        });
      } catch (error) {
        console.error("Fetch Profile Error:", error);
        toast.error(error.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Profile
  const handleSave = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const phone = formData.phone.trim();

    if (!name) {
      return toast.error("Name is required");
    }

    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return toast.error("Enter a valid 10-digit phone number");
    }

    try {
      setSaving(true);

      const response = await api.put("/auth/profile", {
        name,
        phone,
      });

      const updatedUser = response.data.user;

      setProfile((prev) => ({
        ...prev,
        name: updatedUser.name,
        phone: updatedUser.phone || "",
      }));

      setFormData({
        name: updatedUser.name,
        phone: updatedUser.phone || "",
      });

      setIsEditing(false);
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error("Update Profile Error:", error);
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // Cancel Editing
  const handleCancel = () => {
    setFormData({
      name: profile.name,
      phone: profile.phone,
    });

    setIsEditing(false);
  };

  // Generate Initials
  const initials = profile.name
    ? profile.name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  // Loading State
  if (loading) {
    return (
      <div className="md:ml-46 lg:ml-61 flex min-h-screen items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
          <div className="mb-6 flex justify-center gap-2">
            <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600 [animation-delay:-0.3s]" />
            <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600 [animation-delay:-0.15s]" />
            <div className="h-3.5 w-3.5 animate-bounce rounded-full bg-purple-600" />
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Loading Your Profile
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Fetching your profile information. Please wait...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="md:ml-46 lg:ml-61 min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your personal information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
          {/* Profile Header */}
          <div className="bg-linear-to-r from-purple-600 to-purple-500 px-6 py-8">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/50 bg-white text-3xl font-bold text-purple-700">
                {initials}
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-white">
                  {profile.name || "Your Name"}
                </h2>

                <p className="mt-1 text-sm text-purple-100">{profile.email}</p>

                <span className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
                  Sweety Member
                </span>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Personal Information
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Your account details
                </p>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 rounded-xl bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700 transition hover:bg-purple-100"
                >
                  <Pencil size={16} />
                  Edit
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-500"
                  />

                  <input
                    type="text"
                    name="name"
                    value={isEditing ? formData.name : profile.name}
                    onChange={handleChange}
                    readOnly={!isEditing}
                    placeholder="Enter your name"
                    className={`w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none ${
                      isEditing
                        ? "border-purple-200 bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        : "cursor-default border-gray-100 bg-gray-50 text-gray-600"
                    }`}
                  />
                </div>
              </div>

              {/* Email Address - Read Only */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-500"
                  />

                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                    disabled={false}
                    className="w-full cursor-not-allowed rounded-xl border border-gray-100 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-500 outline-none"
                  />
                </div>

                <p className="mt-1 text-xs text-gray-400">
                  Email address cannot be changed.
                </p>
              </div>

              {/* Phone Number */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-500"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={isEditing ? formData.phone : profile.phone}
                    onChange={handleChange}
                    readOnly={!isEditing}
                    maxLength={10}
                    inputMode="numeric"
                    placeholder="Enter your phone number"
                    className={`w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none ${
                      isEditing
                        ? "border-purple-200 bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        : "cursor-default border-gray-100 bg-gray-50 text-gray-600"
                    }`}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              {isEditing && (
                <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={saving}
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    <X size={17} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      <LoaderCircle size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}

                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
