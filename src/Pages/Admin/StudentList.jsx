import React, { useEffect, useState } from "react";
import axios from "../../api";
import DashboardLayout from "../../components/DashboardLayout";

const StudentList = () => {

  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [semester, setSemester] = useState("All");
  const [selectedBatch, setSelectedBatch] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentRes, batchRes] = await Promise.all([
          axios.get("/admin/students"),
          axios.get("/batches")
        ]);
        setStudents(studentRes.data);
        setBatches(batchRes.data);
      } catch(error) {
        console.log("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const filteredStudents = students.filter(s => {
    const matchSem = semester === "All" || s.semester === Number(semester);
    const matchBatch = selectedBatch === "All" || (s.batch && s.batch._id === selectedBatch);
    return matchSem && matchBatch;
  });

  return (
    <DashboardLayout>

      {/* Title */}

      <h2 className="text-2xl font-bold text-[#0A1F44] mb-6">
        Student List
      </h2>


      {/* Filters */}
      <div className="mb-4 flex gap-6">

        <div>
          <label className="mr-3 font-semibold text-[#0A1F44]">Semester:</label>
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option value="All">All</option>
            <option value="1">Sem 1</option>
            <option value="2">Sem 2</option>
            <option value="3">Sem 3</option>
            <option value="4">Sem 4</option>
            <option value="5">Sem 5</option>
            <option value="6">Sem 6</option>
          </select>
        </div>

        <div>
          <label className="mr-3 font-semibold text-[#0A1F44]">Batch:</label>
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option value="All">All</option>
            {batches.map(b => (
              <option key={b._id} value={b._id}>{b.course} ({b.batchCode})</option>
            ))}
          </select>
        </div>

      </div>



      {/* Table */}

      <div className="w-full bg-white rounded-xl shadow-md overflow-hidden">

  <table className="w-full text-sm">

    <thead className="bg-[#0A1F44] text-white">
      <tr>

        <th className="p-4 text-left w-1/4">
          Roll No
        </th>

        <th className="p-4 text-left w-1/5">
          Name
        </th>

        <th className="p-4 text-left w-1/5">
          Batch & Section
        </th>

        <th className="p-4 text-left w-1/5">
          Department
        </th>
        
        <th className="p-4 text-left w-1/4">
          Semester
        </th>
        
      </tr>
    </thead>

<tbody>
  {[...filteredStudents]
    .sort((a, b) => a.rollNo - b.rollNo)
    .map((student) => (
      <tr
        key={student._id}
        className="border-b hover:bg-gray-50"
      >

        <td className="p-4">
          {student.rollNo}
        </td>

        <td className="p-4">
          {student.userId?.name}
        </td>

        <td className="p-4">
          {student.batch ? (
            <span className="text-sm">
              {student.batch.batchCode} {student.section ? `(Sec: ${student.section})` : ""}
            </span>
          ) : "N/A"}
        </td>

        <td className="p-4">
          {student.department}
        </td>

        <td className="p-4">
          {student.semester}
        </td>

      </tr>
    ))}
</tbody>
     

  </table>

</div>

    </DashboardLayout>
  );
};

export default StudentList;

