import React, { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../components/DashboardLayout";
import GlassCard from "../components/GlassCard";
import API from "../api";
import toast, { Toaster } from "react-hot-toast";

const CLASS_DURATION = 45 * 60;

const subjects = [
  "Computer Graphics",
  "Numerical Techniques",
  "Data Science"
];

const TeacherDashboard = () => {

  const [students, setStudents] = useState([]);
  const [presentStudents, setPresentStudents] = useState([]);
  const [absentStudents, setAbsentStudents] = useState([]);

  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [classActive, setClassActive] = useState(false);


  const [timeLeft, setTimeLeft] = useState(CLASS_DURATION);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await API.get("/students");
        const sortedStudents = res.data.sort((a,b)=> a.rollNo-b.rollNo);
        setStudents(sortedStudents);
      } catch {
        toast.error("Failed to load students");
      }
    };

    fetchStudents();
  }, []);

  /* ================= END CLASS ================= */

  const endClass = useCallback(async () => {
    try {
      await API.post("/class/end", {
        subject: selectedSubject
      });

      const absent = students
        .map(s => s.userId?._id)
        .filter(id => id && !presentStudents.includes(id));

      setAbsentStudents(absent);
      setClassActive(false);
      setTimeLeft(CLASS_DURATION);
      toast.success("Class Ended");
    } catch {
      toast.error("Failed to end class");
    }
  }, [selectedSubject, students, presentStudents]);

  /* ================= TIMER ================= */

  useEffect(() => {
    if (!classActive) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endClass();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [classActive, endClass]);

  const formatTime = (seconds) => {

    const m = Math.floor(seconds / 60);
    const s = seconds % 60;

    return `${m}:${s < 10 ? "0" : ""}${s}`;

  };

  /* ================= START CLASS ================= */

  const startClass = async () => {

    if (!selectedSubject) {
      toast.error("Select subject first");
      return;
    }

    try {
      setLoading(true);

      await API.post("/class/start", {
        subject: selectedSubject
      });

      setClassActive(true);
      setTimeLeft(CLASS_DURATION);
      setPresentStudents([]);
      setAbsentStudents([]);

      toast.success("Class Started");
    } catch (err) {
      console.log(err.response?.data);
      toast.error(
        err.response?.data?.message || "Failed to start class"
      );
    } finally {
      setLoading(false);
    }

  };

  /* ================= MARK ATTENDANCE ================= */

  const markAttendance = async (studentId, status) => {

    if (!classActive) {
      toast.error("Class not active");
      return;
    }

    if (presentStudents.includes(studentId) || absentStudents.includes(studentId)) {
      toast("Already marked");
      return;
    }

    try {

      await API.post("/attendance/manual", {

        studentId,
        subject: selectedSubject,
        semester: 6,
        status: status,
        date: selectedDate

      });
      
      if (status === "Present") {
        setPresentStudents(prev => [...prev, studentId]);
      } else {
        setAbsentStudents(prev => [...prev, studentId]);
      }
      toast.success(status === "Present" ? "Marked Present" : "Marked Absent");

    } catch {

      toast.error("Attendance error");

    }

  };

  return (

    <DashboardLayout>

      <Toaster position="top-right" />

      {/* ================= CLASS PANEL ================= */}

      <GlassCard className="p-6 mb-8">

        <h2 className="text-xl font-bold text-[#0A1F44] mb-4">
          Class Session
        </h2>
        
        <div className="flex gap-4 mb-4">
          <select
            value={selectedSubject}
            disabled={classActive}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="input-field flex-1"
          >
            <option value="">Select Subject</option>
            {subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>

          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            disabled={classActive}
            className="input-field flex-1"
          />
        </div>

        {classActive && (

          <div className="text-lg font-bold text-[#0A1F44] mb-4">
            Time Left : {formatTime(timeLeft)}
          </div>

        )}

        {!classActive ? (

          <button
            onClick={startClass}
            disabled={loading}
            className="bg-[#0A1F44] text-white px-6 py-2 rounded-lg hover:scale-105 transition"
          >
            Start Class
          </button>

        ) : (

          <button
            onClick={endClass}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition"
          >
            End Class
          </button>

        )}

      </GlassCard>

      {/* ================= STUDENT TABLE ================= */}

      <div className="bg-white rounded-2xl p-8 mb-8 shadow-md">

        <h3 className="text-xl font-bold mb-4 text-[#0A1F44]">
          Student List
        </h3>

        <table className="w-full">

          <tbody>

            {students.map(student => (

              <tr key={student._id} className="border-b">

                <td className="py-3">{student.rollNo}</td>

                <td>{student.userId?.name}</td>

                <td className="flex gap-2">

                  <button
                       disabled={!classActive || presentStudents.includes(student.userId?._id) || absentStudents.includes(student.userId?._id)}
                       onClick={() => markAttendance(student.userId?._id, "Present")}
                       className="bg-green-600 text-white px-4 mt-5 mb-3 py-1 rounded hover:scale-105 transition disabled:opacity-50"
                  >
                      Present
                  </button>

                  <button
                       disabled={!classActive || presentStudents.includes(student.userId?._id) || absentStudents.includes(student.userId?._id)}
                       onClick={() => markAttendance(student.userId?._id, "Absent")}
                       className="bg-red-600 text-white px-4 mt-5 mb-3 py-1 rounded hover:scale-105 transition disabled:opacity-50"
                  >
                      Absent
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* ================= PRESENT ================= */}

      <div className="bg-white rounded-xl p-6 mb-8 shadow-md">

        <h3 className="text-lg font-bold text-green-600 mb-4">
          Present Students
        </h3>

        {presentStudents.map(id => {

          const student = students.find(s => s.userId?._id === id);

          return <p key={id}>{student?.userId?.name}</p>;

        })}

      </div>

      {/* ================= ABSENT ================= */}

      <div className="bg-white rounded-xl p-6 shadow-md">

        <h3 className="text-lg font-bold text-red-500 mb-4">
          Absent Students
        </h3>

        {absentStudents.map(id => {

          const student = students.find(s => s.userId?._id === id);

          return <p key={id}>{student?.userId?.name}</p>;

        })}

      </div>

    </DashboardLayout>

  );

};

export default TeacherDashboard;