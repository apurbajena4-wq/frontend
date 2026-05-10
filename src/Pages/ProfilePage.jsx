import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import API from "../api";

const ProfilePage = () => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : {};
  });
  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/auth/me");
        setUser(response.data);
        setName(response.data.name || "");
        setEmail(response.data.email || "");
        localStorage.setItem("user", JSON.stringify(response.data));
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (newPassword && newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSaving(true);
      const response = await API.put("/auth/me", {
        name,
        email,
        newPassword: newPassword || undefined,
      });

      setUser(response.data);
      localStorage.setItem("user", JSON.stringify(response.data));
      setMessage("Profile updated successfully.");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            <div className="w-28 h-28 rounded-full bg-indigo-600 text-white text-5xl font-bold flex items-center justify-center">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-gray-900">{user?.name || "User"}</h1>
              <p className="text-gray-500 mt-1">{user?.role?.charAt(0)?.toUpperCase() + user?.role?.slice(1)} profile</p>
              <p className="text-sm text-gray-400 mt-2">Joined {formatDate(user?.createdAt)}</p>
            </div>
          </div>

          {loading ? (
            <div className="text-gray-600">Loading profile...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl border border-gray-100 bg-gray-50 p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Account Details</h2>
                <div className="space-y-3 text-gray-700">
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium">{user?.name || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">{user?.email || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Role</p>
                    <p className="font-medium">{user?.role || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Account Created</p>
                    <p className="font-medium">{formatDate(user?.createdAt)}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-gray-100 bg-gray-50 p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile Summary</h2>
                <p className="text-gray-600 leading-relaxed">
                  You can update your name, email, or password here. Your role and account creation date remain unchanged.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-2xl bg-red-50 border border-red-200 p-4 text-red-700">
              {error}
            </div>
          )}
          {message && (
            <div className="mt-6 rounded-2xl bg-green-50 border border-green-200 p-4 text-green-700">
              {message}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Edit Profile</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="block">
                <span className="text-gray-700">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 block w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  type="text"
                  required
                />
              </label>

              <label className="block">
                <span className="text-gray-700">Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 block w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  type="email"
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="block">
                <span className="text-gray-700">New Password</span>
                <input
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="mt-2 block w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  type="password"
                  placeholder="Leave blank to keep current password"
                />
              </label>

              <label className="block">
                <span className="text-gray-700">Confirm New Password</span>
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-2 block w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  type="password"
                  placeholder="Repeat new password"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
