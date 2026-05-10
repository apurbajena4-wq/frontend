import React, { useState } from "react";
import axios from "../../api";
import DashboardLayout from "../../components/DashboardLayout";

const AddTeacher = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    password: "123456"
  });

  const [loading, setLoading] = useState(false);

  const inputStyle =
  "w-full p-3 border-2 border-[#0a1f44] rounded-xl outline-none \
  focus:ring-4 focus:ring-[#0a1f44]/30 focus:border-[#0a1f44] transition";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await axios.post("/teachers", formData);

      alert("Teacher Added Successfully");

      setFormData({
        name: "",
        email: "",
        department: "",
        password: "123456"
      });

    } catch (error) {

      alert(error.response?.data?.message || "Error adding teacher");

    } finally {

      setLoading(false);

    }

  };

  return (

    <DashboardLayout>

      {/* Navy Background */}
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

          <h2 className="text-3xl font-bold text-[#0a1f44] text-center mb-6">
            Add Teacher
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={inputStyle}
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={inputStyle}
              required
            />

            {/* Department */}
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={inputStyle}
              required
            >
              <option value="">Select Department</option>
              <option value="BCA">BCA</option>
              <option value="BBA">BBA</option>
            </select>

            {/* Password */}
            <input
              type="text"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={inputStyle}
            />

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="
              w-full bg-[#0a1f44] text-white py-3 rounded-lg font-semibold
              transition-all duration-300
              hover:bg-[#142f66]
              hover:scale-105
              hover:shadow-lg
              "
            >
              {loading ? "Adding..." : "Add Teacher"}
            </button>

          </form>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default AddTeacher;