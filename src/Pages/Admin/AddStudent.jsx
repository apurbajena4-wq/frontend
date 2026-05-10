import React, { useState, useEffect } from "react";
import axios from "../../api";
import DashboardLayout from "../../components/DashboardLayout";
import toast, { Toaster } from "react-hot-toast";

const AddStudent = () => {

  const [batches, setBatches] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNo: "",
    department: "",
    batch: "",
    section: "",
    semester: 1
  });

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const res = await axios.get("/batches");
        setBatches(res.data);
      } catch {
        toast.error("Failed to load batches");
      }
    };
    fetchBatches();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post("/students", form);

      toast.success("Student Created Successfully");

      setForm({
        name: "",
        email: "",
        password: "",
        rollNo: "",
        department: "",
        batch: "",
        section: "",
        semester: 1
      });

    } catch (error) {

      console.error(error.response?.data || error);

      toast.error(error.response?.data?.message || "Error creating student");

    }
  };

  return (
    <DashboardLayout>
      <Toaster position="top-right" />

      <div className="flex justify-center items-center min-h-[80vh]">

        {/* Card */}
        <div className="bg-white p-10 rounded-2xl w-full max-w-md shadow-[0_10px_30px_rgba(10,31,68,0.35)]transition-all duration-500 hover:shadow-[0_15px_50px_rgba(10,31,68,0.6)] hover:-translate-y-1 animate-[float_4s_ease-in-out_infinite]
">

          <h2 className="text-3xl font-bold text-[#0a1f44] text-center mb-6">
            Add Student
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              placeholder="Name"
              className="w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none 
                         focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition"
              value={form.name}
              onChange={(e)=>setForm({...form,name:e.target.value})}
            />

            <input
              placeholder="Email"
              className="w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none 
                         focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition"
              value={form.email}
              onChange={(e)=>setForm({...form,email:e.target.value})}
            />

            <input
              placeholder="Password"
              type="password"
              className="w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none 
                         focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition"
              value={form.password}
              onChange={(e)=>setForm({...form,password:e.target.value})}
            />

            <input
              placeholder="Roll No"
              className="w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none 
                        focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition"
              value={form.rollNo}
              onChange={(e)=>setForm({...form,rollNo:e.target.value})}
            />

            {/* Department */}
            <select
              className="w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none 
                         focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition"
              value={form.department}
              onChange={(e)=>setForm({...form,department:e.target.value})}
            >
              <option value="">Select Department</option>
              <option value="BCA">BCA</option>
              <option value="BBA">BBA</option>
            </select>

            {/* Batch */}
            <select
              className="w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none 
                         focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition"
              value={form.batch}
              onChange={(e)=>setForm({...form,batch:e.target.value})}
            >
              <option value="">Select Batch</option>
              {batches.map(b => (
                <option key={b._id} value={b._id}>{b.course} ({b.batchCode})</option>
              ))}
            </select>

            {/* Section */}
            <input
              placeholder="Section (e.g. A, B)"
              className="w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none 
                         focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition"
              value={form.section}
              onChange={(e)=>setForm({...form,section:e.target.value})}
            />

            {/* Button */}
            <button
              className="w-full bg-[#0a1f44] text-white py-3 rounded-lg
              font-semibold transition-all duration-300
              hover:bg-[#102c66] hover:scale-105 active:scale-95"
            >
              Create Student
            </button>

          </form>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default AddStudent;