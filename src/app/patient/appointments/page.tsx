'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/ui';
import { useState } from 'react';
import { Calendar, Clock, Search, Filter } from 'lucide-react';

const appointments = [
    { id: 'A001', doctor: 'Dr. Arun Kumar', dept: 'Cardiology', date: 'Mar 5, 2024', time: '10:30 AM', status: 'confirmed', type: 'Consultation', fee: '₹800' },
    { id: 'A002', doctor: 'Dr. Priya Singh', dept: 'Neurology', date: 'Mar 12, 2024', time: '02:00 PM', status: 'scheduled', type: 'Follow-up', fee: '₹900' },
    { id: 'A003', doctor: 'Dr. Ravi Shankar', dept: 'Orthopedics', date: 'Feb 20, 2024', time: '11:00 AM', status: 'completed', type: 'Consultation', fee: '₹700' },
    { id: 'A004', doctor: 'Dr. Meena Patel', dept: 'Pediatrics', date: 'Feb 14, 2024', time: '09:30 AM', status: 'completed', type: 'Routine Check', fee: '₹600' },
    { id: 'A005', doctor: 'Dr. Suresh Kumar', dept: 'General Medicine', date: 'Jan 28, 2024', time: '03:00 PM', status: 'cancelled', type: 'Consultation', fee: '₹500' },
    { id: 'A006', doctor: 'Dr. Lakshmi Devi', dept: 'Gynecology', date: 'Jan 15, 2024', time: '10:00 AM', status: 'completed', type: 'Consultation', fee: '₹850' },
];

const statusColor: Record<string, string> = {
    confirmed: 'badge-green',
    scheduled: 'badge-blue',
    completed: 'badge-gray',
    cancelled: 'badge-red',
};

export default function AppointmentHistoryPage() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const filtered = appointments.filter(a =>
        (filter === 'all' || a.status === filter) &&
        (a.doctor.toLowerCase().includes(search.toLowerCase()) || a.dept.toLowerCase().includes(search.toLowerCase()))
    );

    const counts = { all: appointments.length, confirmed: 1, scheduled: 1, completed: 3, cancelled: 1 };

    return (
        <DashboardLayout>
            <PageHeader title="My Appointments" subtitle="View and manage all your appointments" action={
                <a href="/patient/book-appointment" className="btn btn-primary btn-sm">+ Book New</a>
            } />

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                {Object.entries(counts).map(([key, count]) => (
                    <button key={key} onClick={() => setFilter(key)} style={{ padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', background: filter === key ? '#0066FF' : 'white', color: filter === key ? 'white' : '#6B7280', transition: 'all 0.15s', textTransform: 'capitalize', border: `1px solid ${filter === key ? '#0066FF' : '#E5E7EB'}` as any }}>
                        {key} <span style={{ fontSize: 11, opacity: 0.75, marginLeft: 4 }}>({count})</span>
                    </button>
                ))}
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ position: 'relative', width: 240 }}>
                        <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search doctor, department..." className="input-field" style={{ paddingLeft: 32, fontSize: 13 }} />
                    </div>
                </div>
            </div>

            <div className="table-container" style={{ background: 'white' }}>
                <table>
                    <thead>
                        <tr><th>ID</th><th>Doctor</th><th>Department</th><th>Date & Time</th><th>Type</th><th>Fee</th><th>Status</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr><td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>No appointments found</td></tr>
                        ) : filtered.map((apt) => (
                            <tr key={apt.id}>
                                <td style={{ fontSize: 12, fontFamily: 'monospace', color: '#0066FF', fontWeight: 600 }}>#{apt.id}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 12 }}>{apt.doctor.split(' ')[1][0]}</div>
                                        <div style={{ fontWeight: 500 }}>{apt.doctor}</div>
                                    </div>
                                </td>
                                <td><span className="badge badge-cyan">{apt.dept}</span></td>
                                <td>
                                    <div style={{ fontSize: 13 }}>{apt.date}</div>
                                    <div style={{ fontSize: 11, color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} />{apt.time}</div>
                                </td>
                                <td style={{ fontSize: 13, color: '#6B7280' }}>{apt.type}</td>
                                <td style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{apt.fee}</td>
                                <td><span className={`badge ${statusColor[apt.status]}`}>{apt.status}</span></td>
                                <td>
                                    {apt.status === 'confirmed' || apt.status === 'scheduled' ? (
                                        <button className="btn btn-danger btn-sm" style={{ fontSize: 11 }}>Cancel</button>
                                    ) : apt.status === 'completed' ? (
                                        <button className="btn btn-secondary btn-sm" style={{ fontSize: 11 }}>View Notes</button>
                                    ) : <span style={{ fontSize: 12, color: '#9CA3AF' }}>—</span>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
