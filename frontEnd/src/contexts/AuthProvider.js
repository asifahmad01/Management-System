// src/contexts/AuthProvider.js
import React, { createContext, useState, useEffect } from 'react';
import API from '../api/client';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user')) || null;
        } catch {
            return null;
        }
    });
    const [token, setToken] = useState(() => localStorage.getItem('token') || null);

    useEffect(() => {
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
        } else {
            localStorage.removeItem('user');
        }
    }, [user]);

    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
            // Set default authorization header for API calls
            API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            localStorage.removeItem('token');
            delete API.defaults.headers.common['Authorization'];
        }
    }, [token]);

    const login = async (username, password) => {
        const { data } = await API.post('/person/login', { username, password });
        setToken(data.token);
        setUser(data.user);
        return data;
    };

    const signup = async (details) => {
        const { data } = await API.post('/person/signup', details);
        setToken(data.token);
        setUser(data.user);
        return data;
    };

    const logout = () => {
        setToken(null);
        setUser(null);
    };

    const value = {
        user,
        token,
        login,
        signup,
        logout,
        isAuthenticated: !!token
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;