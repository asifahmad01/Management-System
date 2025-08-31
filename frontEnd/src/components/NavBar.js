// src/components/NavBar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const h = React.createElement;

export default function NavBar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return h(
        'nav',
        { className: 'bg-primary text-white' },
        h(
            'div',
            { className: 'max-w-6xl mx-auto flex items-center justify-between px-4 py-3' },
            h(Link, { to: '/dashboard', className: 'text-xl font-bold' }, 'HotelMgmt'),
            h(
                'div',
                { className: 'space-x-4' },
                h(Link, { to: '/staff', className: 'hover:text-secondary' }, 'Staff'),
                h(Link, { to: '/menu', className: 'hover:text-secondary' }, 'Menu'),
                h(Link, { to: '/profile', className: 'hover:text-secondary' }, 'Profile'),
                ...(user
                    ? [
                        h(
                            'button',
                            {
                                onClick: onLogout,
                                className: 'ml-4 bg-secondary hover:bg-secondary/90 px-3 py-1 rounded'
                            },
                            'Logout'
                        )
                    ]
                    : [])
            )
        )
    );
}
