import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { FaUserGraduate, FaChalkboardTeacher, FaBuilding, FaSignOutAlt, FaChartPie, FaCalendarCheck } from 'react-icons/fa';

const Sidebar = ({ role }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/signin');
    };

    const adminLinks = [
        { path: '/admin', icon: FaChartPie, label: 'Overview' },
        { path: '/admin/students', icon: FaUserGraduate, label: 'Students' },
        { path: '/admin/teachers', icon: FaChalkboardTeacher, label: 'Teachers' },
        { path: '/admin/departments', icon: FaBuilding, label: 'Departments' },
    ];

    const teacherLinks = [
        { path: '/teacher', icon: FaCalendarCheck, label: 'Mark Attendance' },
        { path: '/teacher/students', icon: FaUserGraduate, label: 'My Students' },
        { path: '/teacher/reports', icon: FaChartPie, label: 'Reports' },
    ];

    const studentLinks = [
        { path: '/student', icon: FaChartPie, label: 'My Attendance' },
        { path: '/student/profile', icon: FaUserGraduate, label: 'Profile' },
    ];

    let links = [];
    if (role === 'admin') links = adminLinks;
    else if (role === 'teacher') links = teacherLinks;
    else if (role === 'student') links = studentLinks;

    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="h-screen w-64 glass border-r border-white/30 fixed left-0 top-0 z-50 flex flex-col p-6"
        >
            <div className="mb-10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    AMS
                </div>
                <h1 className="text-xl font-bold text-text">CampusSync</h1>
            </div>

            <nav className="flex-1 space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path.split('/').length === 2} // Exact match for root dashboard links
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                : 'text-gray-500 hover:bg-white/50 hover:text-primary'
                            }`
                        }
                    >
                        <link.icon className="text-lg" />
                        <span className="font-medium">{link.label}</span>
                    </NavLink>
                ))}
            </nav>

            <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 mt-auto"
            >
                <FaSignOutAlt />
                <span className="font-medium">Sign Out</span>
            </button>
        </motion.div>
    );
};

export default Sidebar;
