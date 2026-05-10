import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import axios from "../../api";
import toast, { Toaster } from "react-hot-toast";

const PassedStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPassedStudents();
  }, []);

  const fetchPassedStudents = async () => {
    try {
      const res = await axios.get("/students/passed");
      setStudents(res.data);
    } catch {
      toast.error("Failed to load passed students");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <Toaster position="top-right" />
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#0A1F44]">Alumni / Passed Students</h2>
          <p className="text-gray-500">Record of all students who have successfully graduated</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(10,31,68,0.08)] overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500">Loading...</div>
        ) : students.length === 0 ? (
          <div className="p-10 text-center text-gray-500">No passed students found.</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-[#0A1F44] text-white">
              <tr>
                <th className="p-4 font-semibold">Roll No</th>
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Course & Batch</th>
                <th className="p-4 font-semibold">Passing Year</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4">{student.rollNo}</td>
                  <td className="p-4 font-medium text-[#0A1F44]">{student.userId?.name}</td>
                  <td className="p-4">
                    {student.batch ? (
                      <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
                        {student.batch.course} ({student.batch.batchCode})
                      </span>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="p-4">
                     {student.batch ? student.batch.passingYear : <span className="text-gray-400">N/A</span>}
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

export default PassedStudents;
