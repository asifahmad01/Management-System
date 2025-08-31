// src/components/Layout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';

const h = React.createElement;

export default function Layout() {
    return h(
        'div',
        { className: 'min-h-screen flex flex-col bg-gray-50 font-sans' },
        h(NavBar),
        h('main', { className: 'flex-1 max-w-6xl mx-auto px-4 py-6' }, h(Outlet)),
        h('footer', { className: 'text-center py-4 text-sm text-gray-500' }, 'Â© 2025 Hotel Management')
    );
}
