'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useState } from 'react';
import {
    LayoutDashboard, Calendar, Users, FileText, CreditCard,
    FlaskConical, Pill, Building2, BedDouble, MessageSquare,
    ChevronLeft, ChevronRight, Activity, User, Stethoscope,
    ClipboardList, UserCog, BarChart3, Home
} from 'lucide-react';

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
}

const patientNav: NavItem[] = [
    { label: 'Dashboard', href: '/patient/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Profile', href: '/patient/profile', icon: <User size={18} /> },
    { label: 'Book Appointment', href: '/patient/book-appointment', icon: <Calendar size={18} /> },
    { label: 'Appointments', href: '/patient/appointments', icon: <ClipboardList size={18} /> },
    { label: 'Medical Records', href: '/patient/records', icon: <FileText size={18} /> },
    { label: 'Billing', href: '/billing', icon: <CreditCard size={18} /> },
    { label: 'Lab Reports', href: '/labs', icon: <FlaskConical size={18} /> },
    { label: 'Feedback', href: '/feedback', icon: <MessageSquare size={18} /> },
];

const doctorNav: NavItem[] = [
    { label: 'Dashboard', href: '/doctor/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'My Patients', href: '/doctor/patients', icon: <Users size={18} /> },
    { label: 'Prescriptions', href: '/doctor/prescriptions', icon: <Pill size={18} /> },
    { label: 'Schedule', href: '/doctor/schedule', icon: <Calendar size={18} /> },
    { label: 'Lab Reports', href: '/labs', icon: <FlaskConical size={18} /> },
];

const adminNav: NavItem[] = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: <BarChart3 size={18} /> },
    { label: 'Appointments', href: '/admin/appointments', icon: <Calendar size={18} /> },
    { label: 'Doctors', href: '/admin/doctors', icon: <Stethoscope size={18} /> },
    { label: 'Departments', href: '/admin/departments', icon: <Building2 size={18} /> },
    { label: 'Rooms & Wards', href: '/admin/rooms', icon: <BedDouble size={18} /> },
    { label: 'All Patients', href: '/admin/patients', icon: <Users size={18} /> },
    { label: 'Billing', href: '/billing', icon: <CreditCard size={18} /> },
    { label: 'Labs', href: '/labs', icon: <FlaskConical size={18} /> },
    { label: 'Pharmacy', href: '/pharmacy', icon: <Pill size={18} /> },
    { label: 'Feedback', href: '/feedback', icon: <MessageSquare size={18} /> },
    { label: 'User Management', href: '/admin/users', icon: <UserCog size={18} /> },
];

const nurseNav: NavItem[] = [
    { label: 'Dashboard', href: '/nurse/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Patients', href: '/nurse/patients', icon: <Users size={18} /> },
    { label: 'Wards', href: '/admin/rooms', icon: <BedDouble size={18} /> },
];

const receptionistNav: NavItem[] = [
    { label: 'Dashboard', href: '/receptionist/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Appointments', href: '/patient/appointments', icon: <Calendar size={18} /> },
    { label: 'Patients', href: '/admin/patients', icon: <Users size={18} /> },
    { label: 'Billing', href: '/billing', icon: <CreditCard size={18} /> },
];

const roleNavMap: Record<string, NavItem[]> = {
    patient: patientNav,
    doctor: doctorNav,
    admin: adminNav,
    nurse: nurseNav,
    receptionist: receptionistNav,
};

export default function Sidebar() {
    const { user } = useAuth();
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    const navItems = user ? (roleNavMap[user.role] || []) : [];

    return (
        <aside style={{
            width: collapsed ? 72 : 260,
            minHeight: '100vh',
            background: 'linear-gradient(180deg, #0a1628 0%, #0d2250 100%)',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            transition: 'width 0.3s ease',
            position: 'relative',
            flexShrink: 0,
        }}>
            {/* Header */}
            <div style={{ padding: collapsed ? '20px 12px' : '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 12px rgba(0,102,255,0.4)' }}>
                    <Activity size={18} color="white" strokeWidth={2.5} />
                </div>
                {!collapsed && (
                    <div>
                        <div style={{ fontSize: 12, fontWeight: 800, color: '#60a5fa', letterSpacing: '-0.2px' }}>SAVEETHA</div>
                        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Medical Hospital</div>
                    </div>
                )}
            </div>

            {/* Role Badge */}
            {!collapsed && user && (
                <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,102,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <User size={14} color="#60a5fa" />
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
                            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'capitalize' }}>{user.role}</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
                <div style={{ marginBottom: 8 }}>
                    {!collapsed && <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 6px', marginBottom: 4 }}>Navigation</div>}
                    {navItems.map((item) => {
                        const active = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 10, padding: collapsed ? '10px 14px' : '9px 12px', borderRadius: 10, textDecoration: 'none', marginBottom: 2, transition: 'all 0.2s ease', background: active ? 'rgba(0,102,255,0.25)' : 'transparent', color: active ? '#93c5fd' : 'rgba(255,255,255,0.6)', justifyContent: collapsed ? 'center' : 'flex-start', position: 'relative' }}>
                                <span style={{ flexShrink: 0 }}>{item.icon}</span>
                                {!collapsed && <span style={{ fontSize: 13, fontWeight: 500 }}>{item.label}</span>}
                                {active && !collapsed && <span style={{ position: 'absolute', right: 12, width: 5, height: 5, borderRadius: '50%', background: '#3b82f6' }} />}
                            </Link>
                        );
                    })}
                </div>

                {/* Home link */}
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 10, padding: collapsed ? '10px 14px' : '9px 12px', borderRadius: 10, textDecoration: 'none', transition: 'all 0.2s ease', color: 'rgba(255,255,255,0.35)', justifyContent: collapsed ? 'center' : 'flex-start', marginTop: 8 }}>
                    <Home size={18} />
                    {!collapsed && <span style={{ fontSize: 13, fontWeight: 500 }}>Home</span>}
                </Link>
            </nav>

            {/* Collapse toggle */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                style={{ position: 'absolute', top: '50%', right: -12, transform: 'translateY(-50%)', width: 24, height: 24, borderRadius: '50%', background: '#1e3a5f', border: '1.5px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10, color: 'rgba(255,255,255,0.6)', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
            >
                {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
            </button>
        </aside>
    );
}
