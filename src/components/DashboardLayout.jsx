import React from "react";
import { useNavigate } from "react-router-dom";
import { FaChartPie, FaUser, FaSignOutAlt } from "react-icons/fa";

const DashboardLayout = ({ children }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/signin");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-gray-200 flex flex-col justify-between p-6">

        <div>
          <h1 className="text-2xl font-bold text-white mb-10">
            AMS <span className="text-indigo-400">CampusSync</span>
          </h1>

          <nav className="space-y-3">
            <button
              onClick={() => navigate(`/${user?.role}/dashboard`)}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg bg-gray-800 hover:bg-indigo-600 transition"
            >
              <FaChartPie />
              Dashboard
            </button>

            <button
              onClick={() => navigate(`/${user?.role}/profile`)}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              <FaUser />
              Profile
            </button>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 justify-center bg-gray-800 hover:bg-red-600 py-3 rounded-lg transition"
        >
          <FaSignOutAlt />
          Sign Out
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">

        {/* Top Bar */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Dashboard
            </h2>
            <p className="text-gray-500 mt-1">
              Welcome back, {user?.name}
            </p>
          </div>

          <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
        </div>

        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
