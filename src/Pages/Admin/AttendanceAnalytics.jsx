import React, { useEffect, useState } from "react";
import axios from "../../api";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import DashboardLayout from "../../components/DashboardLayout";

const COLORS = ["#16a34a", "#ef4444"];

const AttendanceAnalytics = () => {
  const [data, setData] = useState([]);
  const [batches, setBatches] = useState([]);
  const [semester, setSemester] = useState(1);
  const [selectedBatch, setSelectedBatch] = useState("All");

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const res = await axios.get("/batches");
        setBatches(res.data);
      } catch (err) {
        console.error("Failed to load batches:", err);
      }
    };
    fetchBatches();
  }, []);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(`/admin/attendance-analytics?semester=${semester}&batchId=${selectedBatch}`);
        setData(res.data);
      } catch (error) {
        console.error("Attendance fetch error:", error);
      }
    };
    fetchAttendance();
  }, [semester, selectedBatch]);

  return (
    <DashboardLayout>

      <h2 className="text-2xl font-bold mb-6">
        Semester {semester} Attendance
      </h2>

      <div className="flex gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Semester</label>
          <select
            className="border p-2 rounded-lg outline-none focus:ring-2 focus:ring-[#0A1F44]"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Batch</label>
          <select
            className="border p-2 rounded-lg outline-none focus:ring-2 focus:ring-[#0A1F44]"
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
          >
            <option value="All">All Batches</option>
            {batches.map(b => (
              <option key={b._id} value={b._id}>{b.course} ({b.batchCode})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">

        <table className="w-full text-center">

          <thead className="bg-[#0A1F44] text-white">
            <tr>
              <th className="p-3">Student ID</th>
              <th className="p-3">Student Name</th>
              <th className="p-3">Subject</th>
              <th className="p-3">Total</th>
              <th className="p-3">Present</th>
              <th className="p-3">Absent</th>
              <th className="p-3">%</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => {

              const chartData = [
                { name: "Present", value: item.present || 0 },
                { name: "Absent", value: item.absent || 0 },
              ];

              return (
                <tr key={index} className="border-b">

                  <td className="p-3">{item.studentId}</td>

                  <td className="p-3 font-semibold">
                    {item.studentName}
                  </td>

                   <td className="p-3">{item.subject}</td>

                  <td className="p-3">{item.total}</td>

                  <td className="p-3 text-green-600">
                    {item.present}
                  </td>

                  <td className="p-3 text-red-600">
                    {item.absent}
                  </td>

                  <td className="p-3 flex flex-col items-center">

                    <PieChart width={80} height={80}>
                      <Pie data={chartData} dataKey="value" outerRadius={30}>
                        <Cell fill={COLORS[0]} />
                        <Cell fill={COLORS[1]} />
                      </Pie>
                      <Tooltip />
                    </PieChart>

                    <span className="font-semibold">
                      {item.attendancePercentage}%
                    </span>

                  </td>

                  <td className="p-3">

                    {item.attendancePercentage < 75 ? (
                      <span className="text-red-600 font-bold">
                        ⚠ Low
                      </span>
                    ) : (
                      <span className="text-green-600 font-semibold">
                        Good
                      </span>
                    )}

                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
};

export default AttendanceAnalytics;