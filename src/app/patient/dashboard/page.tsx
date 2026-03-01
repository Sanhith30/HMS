'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatCard, Badge, Card, PageHeader } from '@/components/ui';
import { useAuth } from '@/lib/auth-context';
import {
    Calendar, FileText, CreditCard, FlaskConical,
    Clock, CheckCircle, AlertCircle, Heart,
    Activity, User, Pill, ArrowRight, TrendingUp
} from 'lucide-react';
import Link from 'next/link';

const upcomingAppointments = [
    { doctor: 'Dr. Arun Kumar', dept: 'Cardiology', date: 'Mar 5, 2024', time: '10:30 AM', status: 'confirmed', avatar: 'A' },
    { doctor: 'Dr. Priya Singh', dept: 'Neurology', date: 'Mar 12, 2024', time: '02:00 PM', status: 'scheduled', avatar: 'P' },
];

const recentRecords = [
    { title: 'Blood Test Report', date: 'Feb 20, 2024', type: 'Lab', status: 'completed' },
    { title: 'ECG Report', date: 'Feb 15, 2024', type: 'Cardiology', status: 'completed' },
    { title: 'Chest X-Ray', date: 'Jan 30, 2024', type: 'Radiology', status: 'completed' },
];

const vitalSigns = [
    { label: 'Blood Pressure', value: '118/76', unit: 'mmHg', icon: <Heart size={18} />, status: 'normal', color: '#22C55E' },
    { label: 'Heart Rate', value: '72', unit: 'bpm', icon: <Activity size={18} />, status: 'normal', color: '#0066FF' },
    { label: 'Weight', value: '68', unit: 'kg', icon: <TrendingUp size={18} />, status: 'normal', color: '#7C3AED' },
    { label: 'Temp', value: '98.6', unit: '°F', icon: <Activity size={18} />, status: 'normal', color: '#F59E0B' },
];

export default function PatientDashboard() {
    const { user } = useAuth();

    return (
        <DashboardLayout>
            {/* Welcome Banner */}
            <div style={{ background: 'linear-gradient(135deg, #0066FF 0%, #00B8D9 100%)', borderRadius: 20, padding: '28px 32px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 8px 32px rgba(0,102,255,0.25)' }}>
                <div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 4 }}>Good morning,</div>
                    <h1 style={{ fontSize: 26, fontWeight: 800, color: 'white', letterSpacing: '-0.5px', marginBottom: 6 }}>{user?.name || 'Patient'} 👋</h1>
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>Your next appointment is on <strong>Mar 5, 2024 at 10:30 AM</strong></p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexDirection: 'column', alignItems: 'flex-end' }}>
                    <Link href="/patient/book-appointment" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', borderRadius: 10, background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', fontSize: 13, fontWeight: 600, textDecoration: 'none', backdropFilter: 'blur(10px)' }}>
                        <Calendar size={15} /> Book Appointment
                    </Link>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', textAlign: 'right' }}>Patient ID: {user?.uid?.slice(0, 8).toUpperCase()}</div>
                </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard title="Total Visits" value="12" icon={<Calendar size={22} />} color="#0066FF" change={8} changeLabel="vs last year" />
                <StatCard title="Prescriptions" value="5" icon={<Pill size={22} />} color="#7C3AED" />
                <StatCard title="Lab Reports" value="8" icon={<FlaskConical size={22} />} color="#00B8D9" />
                <StatCard title="Pending Bills" value="₹2,400" icon={<CreditCard size={22} />} color="#F59E0B" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20, marginBottom: 20 }}>
                {/* Upcoming Appointments */}
                <Card>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Upcoming Appointments</h3>
                        <Link href="/patient/appointments" style={{ fontSize: 12, color: '#0066FF', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View all <ArrowRight size={12} /></Link>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {upcomingAppointments.map((apt, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px', borderRadius: 12, background: '#F8FAFC', border: '1px solid #E5E7EB' }}>
                                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{apt.avatar}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{apt.doctor}</div>
                                    <div style={{ fontSize: 12, color: '#9CA3AF' }}>{apt.dept}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>{apt.date}</div>
                                    <div style={{ fontSize: 11, color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}><Clock size={10} />{apt.time}</div>
                                </div>
                                <span className={`badge ${apt.status === 'confirmed' ? 'badge-green' : 'badge-blue'}`}>{apt.status}</span>
                            </div>
                        ))}
                        <Link href="/patient/book-appointment" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
                            + Book New Appointment
                        </Link>
                    </div>
                </Card>

                {/* Vital Signs */}
                <Card>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 20 }}>Latest Vital Signs</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {vitalSigns.map((v, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', borderRadius: 10, background: `${v.color}08`, border: `1px solid ${v.color}20` }}>
                                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${v.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: v.color, flexShrink: 0 }}>{v.icon}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 2 }}>{v.label}</div>
                                    <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>{v.value} <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 400 }}>{v.unit}</span></div>
                                </div>
                                <span className="badge badge-green" style={{ fontSize: 10 }}>{v.status}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Recent Records */}
            <Card>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Recent Medical Records</h3>
                    <Link href="/patient/records" style={{ fontSize: 12, color: '#0066FF', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View all <ArrowRight size={12} /></Link>
                </div>
                <div className="table-container">
                    <table>
                        <thead><tr><th>Record</th><th>Type</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
                        <tbody>
                            {recentRecords.map((rec, i) => (
                                <tr key={i}>
                                    <td><div style={{ fontSize: 14, fontWeight: 500, color: '#111827' }}>{rec.title}</div></td>
                                    <td><span className="badge badge-blue">{rec.type}</span></td>
                                    <td style={{ fontSize: 13, color: '#6B7280' }}>{rec.date}</td>
                                    <td><span className="badge badge-green">{rec.status}</span></td>
                                    <td><button className="btn btn-ghost btn-sm" style={{ fontSize: 12 }}>Download</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </DashboardLayout>
    );
}
