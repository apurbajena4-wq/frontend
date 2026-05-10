import React, { useEffect, useState } from "react";
import axios from "../../api";
import DashboardLayout from "../../components/DashboardLayout";

const AssignSubjects = () => {

  const [teachers, setTeachers] = useState([]);
  const [teacherId, setTeacherId] = useState("");
  const [subjects, setSubjects] = useState("");

  const inputStyle =
  "w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none \
  focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition";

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

  const handleAssign = async (e) => {

    e.preventDefault();

    try {

      await axios.post("/teachers/assign-subjects", {
        teacherId,
        subjects: subjects.split(",")
      });

      alert("Subjects Assigned Successfully");

      setTeacherId("");
      setSubjects("");

    } catch {

      alert("Error assigning subjects");

    }

  };

  return (

    <DashboardLayout>

      <div className="min-h-[85vh] flex justify-center items-center">

        {/* Card */}
        <div className="
        bg-white p-10 rounded-2xl w-full max-w-md
        shadow-[0_10px_30px_rgba(10,31,68,0.35)]
        transition-all duration-500
        hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)]
        hover:-translate-y-1
        animate-[float_4s_ease-in-out_infinite]
        ">

          <h2 className="text-3xl font-bold text-[#0A1F44] text-center mb-6">
            Assign Subjects
          </h2>

          <form onSubmit={handleAssign} className="space-y-4">

            {/* Teacher Dropdown */}
            <select
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              className={inputStyle}
              required
            >

              <option value="">Select Teacher</option>

              {teachers.map((teacher) => (
                <option key={teacher._id} value={teacher._id}>
                  {teacher.userId?.name}
                </option>
              ))}

            </select>

            {/* Subjects */}
            <input
              type="text"
              placeholder="Subjects (comma separated)"
              value={subjects}
              onChange={(e) => setSubjects(e.target.value)}
              className={inputStyle}
              required
            />

            {/* Button */}
            <button
              className="
              w-full bg-[#0A1F44] text-white py-3 rounded-lg font-semibold
              transition-all duration-300
              hover:bg-[#142f66]
              hover:scale-105
              hover:shadow-lg
              "
            >
              Assign Subjects
            </button>

          </form>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default AssignSubjects;