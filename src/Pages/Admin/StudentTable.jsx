import React, { useState } from "react";
import StudentPieChart from "./StudentPieChart";

const StudentTable = ({ students }) => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-[#0A1F44] text-white">
            <th className="p-3 text-left">Roll No</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-center">Attendance %</th>
            <th className="p-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => {
            const percent = s.attendancePercentage || 0;

            return (
              <tr key={s._id} className="border-b hover:bg-gray-50">
                <td className="p-3">{s.rollNo}</td>
                <td className="p-3">{s.userId?.name}</td>

                <td
                  className={`p-3 text-center font-semibold ${
                    percent < 60
                      ? "text-red-600"
                      : percent < 75
                      ? "text-orange-500"
                      : "text-green-600"
                  }`}
                >
                  {percent}%
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => setSelectedStudent(s)}
                    className="bg-[#0A1F44] text-white px-4 py-1 rounded-md hover:scale-105 transition"
                  >
                    View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {selectedStudent && (
        <StudentPieChart
          student={selectedStudent}
          close={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
};

export default StudentTable;