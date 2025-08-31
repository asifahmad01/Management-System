// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const h = React.createElement;

export default function ProtectedRoute() {
    const { token } = useAuth();   // or use { user } if that's your gate
    const location = useLocation();
    return token ? h(Outlet) : h(Navigate, { to: '/login', replace: true, state: { from: location } });
}
