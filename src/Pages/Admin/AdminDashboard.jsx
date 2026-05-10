import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";

const AdminDashboard = () => {

  const navigate = useNavigate();

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-[#0A1F44]">
          Admin Dashboard
        </h1>

        <p className="text-gray-500">
          Manage Students, Teachers and Attendance
        </p>

      </div>



      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


        {/* Add Student */}
        <button
          onClick={() => navigate("/admin/add-student")}
          className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          ➕ Add Student
        </button>



        {/* Add Teacher */}
        <button
          onClick={() => navigate("/admin/add-teacher")}
         className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          👨‍🏫 Add Teacher
        </button>



        {/* Assign Subjects */}
        <button
          onClick={() => navigate("/admin/assign-subjects")}
          className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          📘 Assign Subjects
        </button>



        {/* Attendance */}
        <button
          onClick={() => navigate("/admin/attendance")}
         className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          📊 Attendance Analytics
        </button>



        {/* Student List */}
        <button
          onClick={() => navigate("/admin/students")}
          className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          👨‍🎓 Student List
        </button>



        {/* Teacher List */}
        <button
          onClick={() => navigate("/admin/teachers")}
           className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          👩‍🏫 Teacher List
        </button>

        {/* Batch Management */}
        <button
          onClick={() => navigate("/admin/batches")}
           className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          📁 Batch Management
        </button>

        {/* Semester Promotion */}
        <button
          onClick={() => navigate("/admin/promotion")}
           className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          🚀 Promote Semester
        </button>

        {/* Passed Students */}
        <button
          onClick={() => navigate("/admin/passed-students")}
           className="bg-[#0A1F44] text-amber-50 p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)] transition-all duration-500hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_3s_ease-in-out_infinite]" >

          🎓 Passed Students
        </button>



      </div>

    </DashboardLayout>
  );
};

export default AdminDashboard;