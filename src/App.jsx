import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

/* PUBLIC */
import SignInPage from "./Pages/SignInPage.jsx";
import SignUpPage from "./Pages/SignUpPage.jsx";
import ForgotPasswordPage from "./Pages/ForgotPasswordPage.jsx";

/* ADMIN */
import AdminDashboard from "./Pages/Admin/AdminDashboard.jsx";
import AddStudent from "./Pages/Admin/AddStudent.jsx";
import AssignSubjects from "./Pages/Admin/AssignSubjects.jsx";
import AttendanceAnalytics from "./Pages/Admin/AttendanceAnalytics.jsx";
import AddTeacher from "./Pages/Admin/AddTeacher.jsx";
import StudentList from "./Pages/Admin/StudentList.jsx";
import TeacherList from "./Pages/Admin/TeacherList.jsx";
import BatchManagement from "./Pages/Admin/BatchManagement.jsx";
import PassedStudents from "./Pages/Admin/PassedStudents.jsx";
import SemesterPromotion from "./Pages/Admin/SemesterPromotion.jsx";

/* TEACHER */
import TeacherDashboard from "./Pages/TeacherDashboard.jsx";
import ProfilePage from "./Pages/ProfilePage.jsx";

/* STUDENT */
import StudentDashboard from "./Pages/StudentDashboard.jsx";

/* AUTH */
import RequireAuth from "./components/RequireAuth.jsx";

function App() {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route path="/" element={<Navigate to="/signin" />} />

      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* ADMIN */}
      <Route element={<RequireAuth allowedRoles={["admin"]} />}>

        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/profile" element={<ProfilePage />} />
        <Route path="/admin/add-student" element={<AddStudent />} />
        <Route path="/admin/add-teacher" element={<AddTeacher />} />
        <Route path="/admin/assign-subjects" element={<AssignSubjects />} />
        <Route path="/admin/attendance" element={<AttendanceAnalytics />} />
        <Route path="/admin/students" element={<StudentList />} />
        <Route path="/admin/teachers" element={<TeacherList />} />
        <Route path="/admin/batches" element={<BatchManagement />} />
        <Route path="/admin/passed-students" element={<PassedStudents />} />
        <Route path="/admin/promotion" element={<SemesterPromotion />} />

      </Route>

      {/* TEACHER */}
      <Route element={<RequireAuth allowedRoles={["teacher"]} />}>

        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/profile" element={<ProfilePage />} />

      </Route>

      {/* STUDENT */}
      <Route element={<RequireAuth allowedRoles={["student"]} />}>

        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<ProfilePage />} />

      </Route>

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/signin" />} />

    </Routes>
  );
}

export default App;