// src/pages/Login.js
import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const h = React.createElement;

export default function Login() {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const [capsOn, setCapsOn] = useState(false);
    const [remember, setRemember] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    // Hydrate remembered username
    useEffect(() => {
        const remembered = localStorage.getItem('rememberMe') === '1';
        const uname = localStorage.getItem('rememberedUsername') || '';
        setRemember(remembered);
        if (remembered && uname) {
            setCredentials((c) => ({ ...c, username: uname }));
        }
    }, []);

    const handleChange = (e) => {
        setError('');
        const { name, value } = e.target;
        setCredentials((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await login(credentials.username, credentials.password);
            if (remember) {
                localStorage.setItem('rememberMe', '1');
                localStorage.setItem('rememberedUsername', credentials.username);
            } else {
                localStorage.removeItem('rememberMe');
                localStorage.removeItem('rememberedUsername');
            }
            navigate('/dashboard');
        } catch (err) {
            setError(err?.response?.data?.message || 'Login failed');
        } finally {
            setSubmitting(false);
        }
    };

    const disabled = useMemo(
        () => submitting || !credentials.username.trim() || !credentials.password,
        [submitting, credentials]
    );

    return h(
        'div',
        { className: 'relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100' },

        // Decorative blobs
        h('div', { className: 'pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl' }),
        h('div', { className: 'pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl' }),

        h(
            'main',
            { className: 'mx-auto flex max-w-sm flex-col px-4 pt-16' },

            // Header
            h(
                'div',
                { className: 'mb-6 text-center' },
                h('div', { className: 'mx-auto grid h-10 w-10 place-items-center rounded-md bg-slate-900 text-white' }, 'HM'),
                h('h1', { className: 'mt-3 text-2xl font-bold tracking-tight' }, 'Welcome back'),
                h('p', { className: 'mt-1 text-sm text-slate-600' }, 'Sign in to continue')
            ),

            // Card
            h(
                'div',
                { className: 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm' },

                // Error
                error
                    ? h(
                        'div',
                        {
                            role: 'alert',
                            className: 'mb-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700'
                        },
                        error
                    )
                    : null,

                // Form
                h(
                    'form',
                    { onSubmit: handleSubmit, className: 'space-y-4', noValidate: true },

                    // Username
                    h(
                        'div',
                        null,
                        h('label', { htmlFor: 'username', className: 'mb-1 block text-sm font-medium text-slate-700' }, 'Username'),
                        h(
                            'div',
                            { className: 'relative' },
                            h('input', {
                                id: 'username',
                                name: 'username',
                                type: 'text',
                                value: credentials.username,
                                onChange: handleChange,
                                autoComplete: 'username',
                                autoFocus: true,
                                className:
                                    'w-full rounded-md border border-slate-200 px-3 py-2 pl-9 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500',
                                placeholder: 'your.username',
                                'aria-invalid': !!error
                            }),
                            h(UserIcon, {
                                className:
                                    'pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400'
                            })
                        )
                    ),

                    // Password
                    h(
                        'div',
                        null,
                        h('label', { htmlFor: 'password', className: 'mb-1 block text-sm font-medium text-slate-700' }, 'Password'),
                        h(
                            'div',
                            { className: 'relative' },
                            h('input', {
                                id: 'password',
                                name: 'password',
                                type: showPass ? 'text' : 'password',
                                value: credentials.password,
                                onChange: handleChange,
                                onKeyUp: (e) => setCapsOn(e.getModifierState && e.getModifierState('CapsLock')),
                                onKeyDown: (e) => setCapsOn(e.getModifierState && e.getModifierState('CapsLock')),
                                autoComplete: 'current-password',
                                className:
                                    'w-full rounded-md border border-slate-200 px-3 py-2 pl-9 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500',
                                placeholder: 'â¢â¢â¢â¢â¢â¢â¢â¢',
                                'aria-invalid': !!error
                            }),
                            h(LockIcon, {
                                className:
                                    'pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400'
                            }),
                            h(
                                'button',
                                {
                                    type: 'button',
                                    onClick: () => setShowPass((v) => !v),
                                    className: 'absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:bg-slate-100',
                                    'aria-label': showPass ? 'Hide password' : 'Show password'
                                },
                                showPass ? h(EyeOffIcon, { className: 'h-4 w-4' }) : h(EyeIcon, { className: 'h-4 w-4' })
                            )
                        ),
                        capsOn ? h('p', { className: 'mt-1 text-xs text-amber-700' }, 'Warning: Caps Lock is on.') : null
                    ),

                    // Row: remember + forgot
                    h(
                        'div',
                        { className: 'flex items-center justify-between' },
                        h(
                            'label',
                            { className: 'inline-flex items-center gap-2 text-sm text-slate-600' },
                            h('input', {
                                type: 'checkbox',
                                className: 'h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500',
                                checked: remember,
                                onChange: (e) => setRemember(e.target.checked)
                            }),
                            'Remember me'
                        ),
                        h(Link, { to: '/forgot-password', className: 'text-sm text-indigo-600 hover:underline' }, 'Forgot password?')
                    ),

                    // Submit
                    h(
                        'button',
                        {
                            type: 'submit',
                            disabled,
                            className:
                                'mt-1 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-sm text-white transition focus-visible:outline-none focus-visible:ring-2 ' +
                                (disabled
                                    ? 'bg-indigo-300'
                                    : 'bg-indigo-600 hover:bg-indigo-500 focus-visible:ring-indigo-500')
                        },
                        submitting ? h(Spinner) : null,
                        'Login'
                    )
                ),

                // Sign up link
                h(
                    'p',
                    { className: 'mt-4 text-center text-sm text-slate-600' },
                    'Donât have an account? ',
                    h(Link, { to: '/signup', className: 'font-medium text-emerald-600 hover:underline' }, 'Sign Up')
                ),

                // Demo fill button
                h(
                    'button',
                    {
                        type: 'button',
                        onClick: () => setCredentials({ username: 'demo', password: 'Demo@1234' }),
                        className:
                            'mt-3 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50'
                    },
                    'Fill demo credentials'
                )
            ),

            // Footer
            h('p', { className: 'mt-6 text-center text-xs text-slate-500' }, `Â© ${new Date().getFullYear()} Hotel Manager UI`)
        )
    );
}

/* ---------------- Inline icons (no extra libs) ---------------- */

function Spinner() {
    return h('span', {
        className: 'h-4 w-4 animate-spin rounded-full border-2 border-white/70 border-t-white'
    });
}

function UserIcon(props) {
    return h(
        'svg',
        { viewBox: '0 0 24 24', fill: 'none', className: 'stroke-current', ...props },
        h('path', { d: 'M20 21a8 8 0 1 0-16 0', strokeWidth: '1.5' }),
        h('circle', { cx: '12', cy: '7', r: '4', strokeWidth: '1.5' })
    );
}

function LockIcon(props) {
    return h(
        'svg',
        { viewBox: '0 0 24 24', fill: 'none', className: 'stroke-current', ...props },
        h('rect', { x: '4', y: '11', width: '16', height: '9', rx: '2', strokeWidth: '1.5' }),
        h('path', { d: 'M8 11V8a4 4 0 1 1 8 0v3', strokeWidth: '1.5' })
    );
}

function EyeIcon(props) {
    return h(
        'svg',
        { viewBox: '0 0 24 24', fill: 'none', className: 'stroke-current', ...props },
        h('path', { d: 'M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z', strokeWidth: '1.5' }),
        h('circle', { cx: '12', cy: '12', r: '3', strokeWidth: '1.5' })
    );
}

function EyeOffIcon(props) {
    return h(
        'svg',
        { viewBox: '0 0 24 24', fill: 'none', className: 'stroke-current', ...props },
        h('path', { d: 'M3 3l18 18', strokeWidth: '1.5' }),
        h('path', {
            d: 'M10.58 5.08A10.53 10.53 0 0 1 12 5c7 0 11 7 11 7a18.78 18.78 0 0 1-4.49 4.83M6.24 6.24A18.45 18.45 0 0 0 1 12s4 7 11 7a10.78 10.78 0 0 0 4.13-.8',
            strokeWidth: '1.5'
        }),
        h('circle', { cx: '12', cy: '12', r: '3', strokeWidth: '1.5' })
    );
}
