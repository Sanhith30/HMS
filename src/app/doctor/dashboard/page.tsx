'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, Card, StatCard } from '@/components/ui';
import { useAuth } from '@/lib/auth-context';
import { useEffect, useState } from 'react';
import { getAppointmentsByDoctor, type Appointment } from '@/lib/store';
import {
    Users, Calendar, FileText, Activity, Clock,
    Stethoscope, Pill, ArrowRight, TrendingUp, Inbox
} from 'lucide-react';
import Link from 'next/link';

const recentPrescriptions = [
    { patient: 'Ramesh Kumar', medicine: 'Amlodipine 5mg + Atorvastatin 20mg', date: 'Feb 28', status: 'active' },
    { patient: 'Sunita Sharma', medicine: 'Metoprolol 25mg + Aspirin 75mg', date: 'Feb 25', status: 'active' },
    { patient: 'Vikram Singh', medicine: 'Bisoprolol 2.5mg', date: 'Feb 20', status: 'completed' },
];

export default function DoctorDashboard() {
    const { user } = useAuth();
    const now = new Date();
    const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening';

    const [assignedAppts, setAssignedAppts] = useState<Appointment[]>([]);

    useEffect(() => {
        // Get this doctor's email from localStorage
        const doctorEmail = localStorage.getItem('doctorEmail') ?? localStorage.getItem('demoEmail') ?? '';
        setAssignedAppts(getAppointmentsByDoctor(doctorEmail));
    }, []);

    return (
        <DashboardLayout>
            {/* Header Banner */}
            <div style={{ background: 'linear-gradient(135deg, #059669 0%, #22C55E 100%)', borderRadius: 20, padding: '28px 32px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 8px 32px rgba(34,197,94,0.25)' }}>
                <div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 4 }}>{greeting},</div>
                    <h1 style={{ fontSize: 26, fontWeight: 800, color: 'white', letterSpacing: '-0.5px', marginBottom: 6 }}>{user?.name || 'Doctor'} 👨‍⚕️</h1>
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
                        You have <strong>{assignedAppts.length} assigned appointment{assignedAppts.length !== 1 ? 's' : ''}</strong> from admin
                    </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 40, fontWeight: 900, color: 'white' }}>{assignedAppts.length}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>Assigned Appointments</div>
                </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard title="Assigned Patients" value={String(assignedAppts.length)} icon={<Users size={22} />} color="#0066FF" />
                <StatCard title="Total Appointments" value={String(assignedAppts.length)} icon={<Calendar size={22} />} color="#22C55E" />
                <StatCard title="Prescriptions Issued" value="48" icon={<Pill size={22} />} color="#7C3AED" subtitle="This month" />
                <StatCard title="Avg. Rating" value="4.9★" icon={<TrendingUp size={22} />} color="#F59E0B" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20 }}>
                {/* Assigned Appointments from Admin */}
                <Card>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>My Assigned Appointments</h3>
                        <span style={{ fontSize: 12, background: '#EBF3FF', color: '#0066FF', padding: '4px 10px', borderRadius: 8, fontWeight: 700 }}>
                            {assignedAppts.length} total
                        </span>
                    </div>

                    {assignedAppts.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px 20px', color: '#9CA3AF' }}>
                            <Inbox size={40} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
                            <div style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>No appointments yet</div>
                            <p style={{ fontSize: 12 }}>The admin will assign you appointments after patients book and get approved.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {assignedAppts.map((appt, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px', borderRadius: 12, background: '#F8FAFC', border: '1px solid #E5E7EB' }}>
                                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14, flexShrink: 0 }}>
                                        {appt.patientName[0]}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{appt.patientName}</div>
                                        <div style={{ fontSize: 12, color: '#6B7280' }}>{appt.reason}</div>
                                        <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{appt.date} at {appt.time} · {appt.department}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{ background: '#DCFCE7', color: '#16A34A', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>Approved</span>
                                        <div style={{ fontSize: 12, fontWeight: 700, color: '#0066FF', marginTop: 4 }}>₹{appt.fee}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* Recent Prescriptions */}
                <Card>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Recent Prescriptions</h3>
                        <Link href="/doctor/prescriptions" style={{ fontSize: 12, color: '#0066FF', fontWeight: 600, textDecoration: 'none' }}>View all</Link>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {recentPrescriptions.map((rx, i) => (
                            <div key={i} style={{ padding: '14px', borderRadius: 12, background: '#F8FAFC', border: '1px solid #E5E7EB' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                                    <span style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{rx.patient}</span>
                                    <span className={`badge ${rx.status === 'active' ? 'badge-green' : 'badge-gray'}`} style={{ fontSize: 10 }}>{rx.status}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <Pill size={12} color="#7C3AED" />
                                    <span style={{ fontSize: 12, color: '#6B7280' }}>{rx.medicine}</span>
                                </div>
                                <span style={{ fontSize: 11, color: '#9CA3AF', display: 'block', marginTop: 4 }}>{rx.date}</span>
                            </div>
                        ))}
                        <Link href="/doctor/prescriptions" className="btn btn-primary btn-sm" style={{ justifyContent: 'center' }}>+ New Prescription</Link>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
