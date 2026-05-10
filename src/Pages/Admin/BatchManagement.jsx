import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import axios from "../../api";
import toast, { Toaster } from "react-hot-toast";

const BatchManagement = () => {
  const [batches, setBatches] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    course: "",
    academicYear: "",
    admissionYear: "",
    passingYear: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    try {
      const res = await axios.get("/batches");
      setBatches(res.data);
    } catch {
      toast.error("Failed to load batches");
    }
  };

  const handleCreateBatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/batches", formData);
      toast.success(res.data.message);
      setFormData({ course: "", academicYear: "", admissionYear: "", passingYear: "" });
      setShowModal(false);
      fetchBatches();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error creating batch");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this batch?")) return;
    try {
      await axios.delete(`/batches/${id}`);
      toast.success("Batch deleted");
      fetchBatches();
    } catch {
      toast.error("Failed to delete batch");
    }
  };

  return (
    <DashboardLayout>
      <Toaster position="top-right" />
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#0A1F44]">Batch Management</h2>
          <p className="text-gray-500">Manage academic batches and courses</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#0A1F44] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
        >
          + Add New Batch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {batches.map((batch) => (
          <div key={batch._id} className="bg-white/80 backdrop-blur-md border border-white/40 p-6 rounded-2xl shadow-[0_10px_30px_rgba(10,31,68,0.08)] hover:shadow-[0_15px_40px_rgba(10,31,68,0.15)] transition-all duration-300 relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#0A1F44]"></div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-[#0A1F44]">{batch.course}</h3>
                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full font-semibold">{batch.batchCode}</span>
              </div>
              <button onClick={() => handleDelete(batch._id)} className="text-red-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Academic Year:</strong> {batch.academicYear}</p>
              <p><strong>Timeline:</strong> {batch.admissionYear} - {batch.passingYear}</p>
            </div>
          </div>
        ))}
        {batches.length === 0 && (
          <div className="col-span-full text-center py-10 text-gray-500">
            No batches found. Create your first batch!
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl transform transition-all">
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-6">Create New Batch</h3>
            <form onSubmit={handleCreateBatch} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                <input required type="text" placeholder="e.g. BCA, B.Tech" value={formData.course} onChange={(e) => setFormData({...formData, course: e.target.value})} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#0A1F44] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
                <input required type="text" placeholder="e.g. 2023-2026" value={formData.academicYear} onChange={(e) => setFormData({...formData, academicYear: e.target.value})} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#0A1F44] outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admission Year</label>
                  <input required type="number" placeholder="e.g. 2023" value={formData.admissionYear} onChange={(e) => setFormData({...formData, admissionYear: e.target.value})} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#0A1F44] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Passing Year</label>
                  <input required type="number" placeholder="e.g. 2026" value={formData.passingYear} onChange={(e) => setFormData({...formData, passingYear: e.target.value})} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#0A1F44] outline-none" />
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-medium transition">Cancel</button>
                <button type="submit" disabled={loading} className="flex-1 py-3 bg-[#0A1F44] hover:bg-[#08142B] text-white rounded-xl font-medium shadow-lg transition disabled:opacity-50">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default BatchManagement;
