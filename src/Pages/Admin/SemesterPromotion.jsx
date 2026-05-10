import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import axios from "../../api";
import toast, { Toaster } from "react-hot-toast";

const SemesterPromotion = () => {
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [result, setResult] = useState(null);

  const handlePromote = async () => {
    setLoading(true);
    setShowConfirm(false);
    try {
      const res = await axios.post("/students/promote");
      setResult(res.data);
      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "Promotion failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <Toaster position="top-right" />
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#0A1F44]">Semester Promotion</h2>
          <p className="text-gray-500">Promote active students to the next semester bulkly</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md border border-white/40 p-10 rounded-3xl shadow-xl max-w-2xl mx-auto text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#0A1F44] to-indigo-500"></div>
        
        <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>

        <h3 className="text-2xl font-bold text-[#0A1F44] mb-4">Promote All Active Students</h3>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          This action will advance all active students by 1 semester. Students who have completed semester 6 will be automatically marked as "Passed".
        </p>

        {!result ? (
          <button
            onClick={() => setShowConfirm(true)}
            disabled={loading}
            className="bg-[#0A1F44] hover:bg-[#08142B] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Run Semester Promotion"}
          </button>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-left">
            <h4 className="text-green-800 font-bold text-lg mb-2">🎉 Promotion Successful!</h4>
            <ul className="text-green-700 space-y-2">
              <li>• Students promoted to next semester: <strong>{result.promotedCount}</strong></li>
              <li>• Students marked as graduated/passed: <strong>{result.passedCount}</strong></li>
            </ul>
            <button onClick={() => setResult(null)} className="mt-4 text-green-700 font-semibold hover:underline">Acknowledge</button>
          </div>
        )}
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl transform transition-all text-center">
            <h3 className="text-2xl font-bold text-red-600 mb-4">Confirm Promotion</h3>
            <p className="text-gray-600 mb-8">Are you absolutely sure you want to promote all active students? This action modifies the database in bulk.</p>
            
            <div className="flex gap-4">
              <button onClick={() => setShowConfirm(false)} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-medium transition">Cancel</button>
              <button onClick={handlePromote} className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium shadow-lg transition">Yes, Promote</button>
            </div>
          </div>
        </div>
      )}

    </DashboardLayout>
  );
};

export default SemesterPromotion;
