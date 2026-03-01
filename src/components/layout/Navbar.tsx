'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import {
    Bell, Search, ChevronDown, LogOut, User, Settings,
    Activity, Menu, X, Shield
} from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { label: 'Dashboard', href: user ? `/${user.role}/dashboard` : '/' },
        { label: 'Appointments', href: user?.role === 'patient' ? '/patient/appointments' : '/doctor/schedule' },
        { label: 'Doctors', href: '/doctors' },
        { label: 'Records', href: user?.role === 'patient' ? '/patient/records' : '/doctor/patients' },
        { label: 'Billing', href: '/billing' },
        { label: 'Labs', href: '/labs' },
    ];

    const handleLogout = async () => {
        await logout();
        router.push('/');
    };

    return (
        <nav style={{
            position: 'sticky', top: 0, zIndex: 50,
            background: 'rgba(255,255,255,0.88)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0,0,0,0.06)',
            boxShadow: '0 1px 20px rgba(0,0,0,0.04)',
        }}>
            <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
                {/* Logo */}
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,102,255,0.3)' }}>
                        <Activity size={18} color="white" strokeWidth={2.5} />
                    </div>
                    <div>
                        <div style={{ fontSize: 14, fontWeight: 800, color: '#0066FF', lineHeight: 1.2, letterSpacing: '-0.3px' }}>SAVEETHA</div>
                        <div style={{ fontSize: 10, fontWeight: 500, color: '#6B7280', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Medical Hospital</div>
                    </div>
                </Link>

                {/* Center Nav */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, justifyContent: 'center' }} className="desktop-nav">
                    {navLinks.map((link) => {
                        const active = pathname === link.href;
                        return (
                            <Link key={link.href} href={link.href} style={{
                                padding: '6px 14px', borderRadius: 8,
                                fontSize: 13, fontWeight: 500,
                                color: active ? '#0066FF' : '#374151',
                                background: active ? '#EBF3FF' : 'transparent',
                                textDecoration: 'none', transition: 'all 0.15s ease',
                            }}>
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Right section */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    {/* Notifications */}
                    <button style={{ position: 'relative', width: 36, height: 36, borderRadius: 10, background: '#F3F4F6', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Bell size={16} color="#6B7280" />
                        <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: '50%', background: '#EF4444', border: '1.5px solid white' }} />
                    </button>

                    {/* Profile Dropdown */}
                    {user ? (
                        <div style={{ position: 'relative' }}>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 10, background: '#F3F4F6', border: 'none', cursor: 'pointer', transition: 'background 0.15s' }}
                            >
                                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <User size={14} color="white" />
                                </div>
                                <div style={{ textAlign: 'left' }}>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', lineHeight: 1.2 }}>{user.name?.split(' ')[0]}</div>
                                    <div style={{ fontSize: 10, color: '#6B7280', textTransform: 'capitalize' }}>{user.role}</div>
                                </div>
                                <ChevronDown size={14} color="#9CA3AF" />
                            </button>

                            {dropdownOpen && (
                                <div style={{
                                    position: 'absolute', top: '100%', right: 0, marginTop: 8,
                                    background: 'white', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                                    border: '1px solid #E5E7EB', padding: '8px', minWidth: 180, zIndex: 100,
                                }}>
                                    <div style={{ padding: '8px 12px', borderBottom: '1px solid #F3F4F6', marginBottom: 4 }}>
                                        <div style={{ fontSize: 13, fontWeight: 600 }}>{user.name}</div>
                                        <div style={{ fontSize: 11, color: '#9CA3AF' }}>{user.email}</div>
                                        <span className="badge badge-blue" style={{ marginTop: 4 }}>{user.role}</span>
                                    </div>
                                    <button onClick={() => { router.push(`/${user.role}/profile`); setDropdownOpen(false); }} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 13, color: '#374151' }}>
                                        <User size={14} /> Profile
                                    </button>
                                    {user.role === 'admin' && (
                                        <button onClick={() => { router.push('/admin/dashboard'); setDropdownOpen(false); }} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 13, color: '#374151' }}>
                                            <Shield size={14} /> Admin Panel
                                        </button>
                                    )}
                                    <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 13, color: '#EF4444', marginTop: 4 }}>
                                        <LogOut size={14} /> Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: 8 }}>
                            <Link href="/login" className="btn btn-ghost btn-sm">Sign in</Link>
                            <Link href="/register" className="btn btn-primary btn-sm">Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
