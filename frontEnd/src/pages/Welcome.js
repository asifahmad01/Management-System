// src/pages/Welcome.js
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    Home, Lock, UserPlus, Star, Check, Calendar, BarChart, Users, Heart, Phone
} from 'lucide-react';

const h = React.createElement;

export default function Welcome() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = 150;
        };

        setCanvasSize();
        window.addEventListener('resize', setCanvasSize);

        const wave = {
            y: canvas.height / 2,
            length: 0.01,
            amplitude: 30,
            frequency: 0.01
        };

        let increment = wave.frequency;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradient.addColorStop(0, 'rgba(99, 102, 241, 0.8)');
            gradient.addColorStop(1, 'rgba(79, 70, 229, 0.6)');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.moveTo(0, canvas.height);

            for (let i = 0; i < canvas.width; i++) {
                ctx.lineTo(i, wave.y + Math.sin(i * wave.length + increment) * wave.amplitude);
            }

            ctx.lineTo(canvas.width, canvas.height);
            ctx.lineTo(0, canvas.height);
            ctx.closePath();
            ctx.fill();

            increment += wave.frequency;
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', setCanvasSize);
        };
    }, []);

    const year = new Date().getFullYear();

    const bullets = [
        { text: 'Free 14-day trial', icon: h(Calendar, { className: 'h-5 w-5 text-green-600' }) },
        { text: 'No credit card required', icon: h(Check, { className: 'h-5 w-5 text-green-600' }) },
        { text: '24/7 Premium Support', icon: h(Phone, { className: 'h-5 w-5 text-green-600' }) }
    ];

    const features = [
        {
            icon: h(Calendar, { className: 'h-10 w-10 text-indigo-600' }),
            title: 'Reservation Management',
            description: 'Easily manage bookings, check-ins, and check-outs with our intuitive calendar interface.'
        },
        {
            icon: h(Users, { className: 'h-10 w-10 text-indigo-600' }),
            title: 'Guest Experience',
            description: 'Personalize stays with guest preferences, special requests, and loyalty programs.'
        },
        {
            icon: h(BarChart, { className: 'h-10 w-10 text-indigo-600' }),
            title: 'Reporting & Analytics',
            description: 'Gain insights with real-time reports on occupancy, revenue, and guest satisfaction.'
        }
    ];

    return h(
        'div',
        { className: 'min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100' },

        // Header
        h(
            'header',
            { className: 'bg-white/80 backdrop-blur-sm border-b border-gray-200 py-4' },
            h(
                'div',
                { className: 'container mx-auto px-6 flex justify-between items-center' },

                // Logo
                h(
                    'div',
                    { className: 'flex items-center space-x-3' },
                    h(
                        'div',
                        { className: 'bg-indigo-600 w-10 h-10 flex items-center justify-center rounded-lg' },
                        h(Home, { className: 'h-6 w-6 text-white' })
                    ),
                    h('h1', { className: 'text-2xl font-bold text-indigo-800' }, 'Grandeur Suites')
                ),

                // Nav
                h(
                    'nav',
                    { className: 'hidden md:flex space-x-8' },
                    h(
                        Link,
                        { to: '#', className: 'text-gray-600 hover:text-indigo-700 transition flex items-center' },
                        h(Heart, { className: 'h-4 w-4 mr-1' }),
                        ' Features'
                    ),
                    h(
                        Link,
                        { to: '#', className: 'text-gray-600 hover:text-indigo-700 transition flex items-center' },
                        h(Star, { className: 'h-4 w-4 mr-1' }),
                        ' Pricing'
                    ),
                    h(
                        Link,
                        { to: '#', className: 'text-gray-600 hover:text-indigo-700 transition flex items-center' },
                        h(Phone, { className: 'h-4 w-4 mr-1' }),
                        ' Contact'
                    )
                ),

                // Auth buttons
                h(
                    'div',
                    { className: 'flex space-x-4' },
                    h(
                        Link,
                        {
                            to: '/login',
                            className:
                                'flex items-center space-x-1 px-4 py-2 text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition group'
                        },
                        h(Lock, { className: 'h-5 w-5 transition-transform group-hover:scale-110' }),
                        h('span', null, 'Log in')
                    ),
                    h(
                        Link,
                        {
                            to: '/signup',
                            className:
                                'flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-medium rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition group'
                        },
                        h(UserPlus, { className: 'h-5 w-5 transition-transform group-hover:scale-110' }),
                        h('span', null, 'Sign Up')
                    )
                )
            )
        ),

        // Main
        h(
            'main',
            { className: 'flex-1' },

            // Wave + Hero container
            h(
                'div',
                { className: 'relative' },

                // Canvas
                h('canvas', {
                    ref: canvasRef,
                    className: 'w-full h-40 absolute top-0 left-0 z-0'
                }),

                // Hero content
                h(
                    'div',
                    { className: 'container mx-auto px-6 py-16 relative z-10' },
                    h(
                        'div',
                        { className: 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center' },

                        // Text column
                        h(
                            'div',
                            { className: 'flex flex-col justify-center space-y-6' },
                            h(
                                'div',
                                { className: 'inline-block bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-medium mb-2' },
                                'Premium Hotel Management'
                            ),
                            h(
                                'h2',
                                { className: 'text-4xl sm:text-5xl font-bold text-gray-800 leading-tight' },
                                'Experience Luxury Hospitality Management'
                            ),
                            h(
                                'p',
                                { className: 'text-lg text-gray-600' },
                                'Streamline operations, delight guests, and boost revenue with our all-in-one hotel management platform designed for luxury hospitality businesses.'
                            ),
                            h(
                                'div',
                                { className: 'flex flex-col sm:flex-row gap-4' },
                                h(
                                    Link,
                                    {
                                        to: '/signup',
                                        className:
                                            'flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group'
                                    },
                                    h(UserPlus, { className: 'h-5 w-5 transition-transform group-hover:scale-125' }),
                                    h('span', null, 'Start Free Trial')
                                ),
                                h(
                                    Link,
                                    {
                                        to: '/login',
                                        className:
                                            'flex items-center justify-center space-x-2 px-6 py-3 bg-white border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition group'
                                    },
                                    h(Lock, { className: 'h-5 w-5 transition-transform group-hover:scale-125' }),
                                    h('span', null, 'Login to Dashboard')
                                )
                            ),

                            h(
                                'div',
                                { className: 'flex flex-wrap gap-6 mt-4' },
                                ...bullets.map((item, i) =>
                                    h(
                                        'div',
                                        { key: i, className: 'flex items-center' },
                                        h('div', { className: 'bg-green-100 p-2 rounded-full mr-2' }, item.icon),
                                        h('span', { className: 'text-gray-700' }, item.text)
                                    )
                                )
                            )
                        ),

                        // Image column
                        h(
                            'div',
                            { className: 'relative' },
                            h(
                                'div',
                                { className: 'w-full h-96 rounded-2xl overflow-hidden shadow-xl border-8 border-white' },
                                h('img', {
                                    src: 'https://source.unsplash.com/800x600/?luxury,hotel',
                                    alt: 'Luxury hotel interior',
                                    className: 'object-cover w-full h-full'
                                })
                            ),
                            h('div', { className: 'absolute -top-4 -left-4 w-24 h-24 bg-indigo-200 rounded-full mix-blend-soft-light opacity-20 z-[-1]' }),
                            h('div', { className: 'absolute -bottom-4 -right-4 w-32 h-32 bg-amber-200 rounded-full mix-blend-soft-light opacity-20 z-[-1]' })
                        )
                    )
                )
            ),

            // Features section
            h(
                'div',
                { className: 'py-16 bg-white' },
                h(
                    'div',
                    { className: 'container mx-auto px-6' },
                    h(
                        'div',
                        { className: 'text-center max-w-2xl mx-auto mb-16' },
                        h('h2', { className: 'text-3xl md:text-4xl font-bold text-gray-800 mb-4' }, 'Premium Hotel Management Features'),
                        h(
                            'p',
                            { className: 'text-xl text-gray-600' },
                            'Everything you need to manage your hotel efficiently and provide exceptional guest experiences.'
                        )
                    ),
                    h(
                        'div',
                        { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
                        ...features.map((f, i) =>
                            h(
                                'div',
                                {
                                    key: i,
                                    className:
                                        'bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow'
                                },
                                h('div', { className: 'mb-6' }, f.icon),
                                h('h3', { className: 'text-xl font-bold text-gray-800 mb-3' }, f.title),
                                h('p', { className: 'text-gray-600' }, f.description)
                            )
                        )
                    )
                )
            )
        ),

        // Footer
        h(
            'footer',
            { className: 'bg-gradient-to-r from-indigo-800 to-indigo-900 text-white py-12' },
            h(
                'div',
                { className: 'container mx-auto px-6' },
                h(
                    'div',
                    { className: 'grid grid-cols-1 md:grid-cols-4 gap-8' },

                    // Brand
                    h(
                        'div',
                        null,
                        h(
                            'div',
                            { className: 'flex items-center mb-6' },
                            h('div', { className: 'bg-white w-10 h-10 rounded-lg flex items-center justify-center mr-3' }, h(Home, { className: 'h-6 w-6 text-indigo-700' })),
                            h('h2', { className: 'text-xl font-bold' }, 'Grandeur Suites')
                        ),
                        h('p', { className: 'text-indigo-200' }, 'Premium hotel management solutions for luxury hospitality businesses.')
                    ),

                    // Product
                    h(
                        'div',
                        null,
                        h('h3', { className: 'text-lg font-semibold mb-4' }, 'Product'),
                        h(
                            'ul',
                            { className: 'space-y-2 text-indigo-200' },
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Features')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Pricing')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Solutions')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Demo'))
                        )
                    ),

                    // Resources
                    h(
                        'div',
                        null,
                        h('h3', { className: 'text-lg font-semibold mb-4' }, 'Resources'),
                        h(
                            'ul',
                            { className: 'space-y-2 text-indigo-200' },
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Blog')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Guides')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Support')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'API'))
                        )
                    ),

                    // Company
                    h(
                        'div',
                        null,
                        h('h3', { className: 'text-lg font-semibold mb-4' }, 'Company'),
                        h(
                            'ul',
                            { className: 'space-y-2 text-indigo-200' },
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'About Us')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Careers')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Contact')),
                            h('li', null, h(Link, { to: '#', className: 'hover:text-white transition' }, 'Partners'))
                        )
                    )
                ),

                h(
                    'div',
                    { className: 'border-t border-indigo-700 mt-12 pt-8 text-center text-indigo-300' },
                    `Â© ${year} Grandeur Suites Management. All rights reserved.`
                )
            )
        )
    );
}
