// App.js
import React from "react";
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthProvider from "./src/contexts/AuthProvider";
import ProtectedRoute from "./src/components/ProtectedRoute";
import Layout from "./src/components/Layout";

import Welcome from "./src/pages/Welcome";
import Signup from "./src/pages/Signup";     // your no-JSX or JSX components are fine
import Login from "./src/pages/Login";
import Dashboard from "./src/pages/Dashboard";
import Profile from "./src/pages/Profile";
import StaffList from "./src/pages/StaffList";
import AddStaff from "./src/pages/AddStaff";
import EditStaff from "./src/pages/EditStaff";
import MenuList from "./src/pages/MenuList";
import AddMenu from "./src/pages/AddMenu";
import EditMenu from "./src/pages/EditMenu";

export default function App() {

    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://cdn.tailwindcss.com";
        script.async = true;
        document.head.appendChild(script);
    }, []);
    
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    {/* Public */}
                    <Route path="/" element={<Welcome />} />
                    <Route path="signup" element={<Signup />} />
                    <Route path="login" element={<Login />} />

                    {/* Protected */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layout />}>
                            <Route path="dashboard" element={<Dashboard />} />
                            <Route path="profile" element={<Profile />} />
                            <Route path="staff" element={<StaffList />} />
                            <Route path="staff/add" element={<AddStaff />} />
                            <Route path="staff/:id/edit" element={<EditStaff />} />
                            <Route path="menu" element={<MenuList />} />
                            <Route path="menu/add" element={<AddMenu />} />
                            <Route path="menu/:id/edit" element={<EditMenu />} />
                        </Route>
                    </Route>

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </Router>

    );
}
