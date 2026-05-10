import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import StudentSubjectPie from "../components/StudentSubjectPie";
import API from "../api";
import { Toaster } from "react-hot-toast";

const SUBJECTS = ["Computer Graphics", "Data Science", "Numerical Techniques"];

const StudentDashboard = () => {

  const [attendance, setAttendance] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    present: 0,
    percentage: 0,
  });

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const calculateOverallStats = (data) => {
      const total = data.length;
      const present = data.filter((a) => a.status === "Present").length;
      const percentage = total === 0 ? 0 : Math.round((present / total) * 100);
      setStats({ total, present, percentage });
    };

    const fetchAttendance = async () => {
      if (!user?._id) return;
      try {
        const res = await API.get(`/attendance/student/${user._id}`);
        setAttendance(res.data || []);
        calculateOverallStats(res.data || []);
      } catch (err) {
        console.error("Attendance fetch failed", err);
      }
    };

    fetchAttendance();
  }, [user?._id]);

  /* ================= SUBJECT STATS ================= */

  const getSubjectStats = (subject) => {

    const records = attendance.filter((a) => a.subject === subject);

    const total = records.length;

    const present = records.filter((a) => a.status === "Present").length;

    const percentage =
      total === 0 ? 0 : Math.round((present / total) * 100);

    return { records, percentage };

  };

  return (
    <DashboardLayout>

      <Toaster position="top-right" />

      {/* ================= SUMMARY ================= */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">

        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <p className="text-gray-500">Total Classes</p>
          <h2 className="text-4xl font-bold text-[#0A1F44]">
            {stats.total}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <p className="text-gray-500">Present</p>
          <h2 className="text-4xl font-bold text-[#0A1F44]">
            {stats.present}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <p className="text-gray-500">Attendance %</p>
          <h2 className="text-4xl font-bold text-[#0A1F44]">
            {stats.percentage}%
          </h2>
        </div>

      </div>

      {/* ================= SUBJECT SECTION ================= */}

      <h2 className="text-xl font-bold mb-6 text-[#0A1F44]">
        Subject-wise Attendance
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {SUBJECTS.map((subject) => {

          const { records, percentage } = getSubjectStats(subject);

          return (

            <div
              key={subject}
              className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-xl transition"
            >

              <StudentSubjectPie
                subject={subject}
                records={records}
                percentage={percentage}
              />

            </div>

          );

        })}

      </div>

      {/* ================= HISTORY ================= */}

      <div className="bg-white p-6 rounded-2xl shadow-md mt-14 border">

        <h3 className="text-lg font-bold mb-6 text-[#0A1F44]">
          Recent Attendance History
        </h3>

        {attendance.length === 0 ? (

          <p className="text-gray-400">No attendance found</p>

        ) : (

          <table className="w-full text-left">

            <thead>

              <tr className="border-b text-[#0A1F44]">
                <th className="py-3">Date</th>
                <th>Subject</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {attendance.slice(0, 5).map((a) => (

                <tr
                  key={a._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-3">
                    {new Date(a.createdAt).toLocaleDateString()}
                  </td>

                  <td>{a.subject}</td>

                  <td className="font-semibold text-[#0A1F44]">
                    {a.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </DashboardLayout>
  );

};

export default StudentDashboard;