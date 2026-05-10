import React, { useEffect, useState } from "react";
import axios from "../../api";
import DashboardLayout from "../../components/DashboardLayout";

const TeacherList = () => {

  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get("/teachers");
        setTeachers(res.data);
      } catch (error) {
        console.error("Error loading teachers", error);
      }
    };
    fetchTeachers();
  }, []);


  return (
    <DashboardLayout>

      <h2 className="text-2xl font-bold text-[#0A1F44] mb-6">
        Teacher List
      </h2>

      <div className="bg-white rounded-xl shadow p-4">

        <table className="w-full">

          <thead className="bg-[#0A1F44] text-white">

            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Subjects</th>
            </tr>

          </thead>

          <tbody>

            {teachers.map((teacher) => (

              <tr key={teacher._id} className="border-b">

                <td className="p-3">
                  {teacher.userId?.name}
                </td>

                <td className="p-3">
                  {teacher.userId?.email}
                </td>

                <td className="p-3">
                  {teacher.department}
                </td>

                <td className="p-3">
                  {teacher.subjects?.join(", ") || "Not Assigned"}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
};

export default TeacherList;