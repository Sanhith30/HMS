'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/ui';
import { useState } from 'react';
import { Search, Eye, Pill } from 'lucide-react';

const patients = [
    { id: 'P001', name: 'Ramesh Kumar', age: 58, gender: 'Male', condition: 'Hypertension', lastVisit: 'Feb 28, 2024', status: 'active', blood: 'B+', phone: '+91 98765 00001' },
    { id: 'P002', name: 'Sunita Sharma', age: 42, gender: 'Female', condition: 'Cardiac Arrhythmia', lastVisit: 'Feb 25, 2024', status: 'critical', blood: 'O+', phone: '+91 98765 00002' },
    { id: 'P003', name: 'Alwin Peter', age: 34, gender: 'Male', condition: 'Palpitations', lastVisit: 'Feb 20, 2024', status: 'active', blood: 'A+', phone: '+91 98765 00003' },
    { id: 'P004', name: 'Meghana Rao', age: 67, gender: 'Female', condition: 'Post-CABG recovery', lastVisit: 'Feb 18, 2024', status: 'monitoring', blood: 'AB+', phone: '+91 98765 00004' },
    { id: 'P005', name: 'Kiran Naidu', age: 29, gender: 'Male', condition: 'Stress-induced chest pain', lastVisit: 'Feb 14, 2024', status: 'active', blood: 'O-', phone: '+91 98765 00005' },
    { id: 'P006', name: 'Lakshmi Iyer', age: 54, gender: 'Female', condition: 'Heart failure (NYHA II)', lastVisit: 'Feb 10, 2024', status: 'monitoring', blood: 'B-', phone: '+91 98765 00006' },
];

const statusBadge: Record<string, string> = { active: 'badge-green', critical: 'badge-red', monitoring: 'badge-yellow' };

export default function DoctorPatientsPage() {
    const [search, setSearch] = useState('');
    const filtered = patients.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) || p.condition.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            <PageHeader title="My Patients" subtitle={`${patients.length} assigned patients`} action={
                <div style={{ position: 'relative' }}>
                    <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patients..." className="input-field" style={{ paddingLeft: 32, fontSize: 13, width: 220 }} />
                </div>
            } />

            <div className="table-container" style={{ background: 'white' }}>
                <table>
                    <thead>
                        <tr><th>Patient</th><th>Age / Blood</th><th>Condition</th><th>Last Visit</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {filtered.map((p) => (
                            <tr key={p.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 13 }}>{p.name[0]}</div>
                                        <div>
                                            <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{p.name}</div>
                                            <div style={{ fontSize: 11, color: '#9CA3AF' }}>{p.id} · {p.phone}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ fontSize: 13, fontWeight: 600 }}>{p.age}y, {p.gender}</div>
                                    <span className="badge badge-red" style={{ fontSize: 10 }}>{p.blood}</span>
                                </td>
                                <td style={{ fontSize: 13, color: '#374151', maxWidth: 180 }}>{p.condition}</td>
                                <td style={{ fontSize: 12, color: '#6B7280' }}>{p.lastVisit}</td>
                                <td><span className={`badge ${statusBadge[p.status]}`} style={{ textTransform: 'capitalize' }}>{p.status}</span></td>
                                <td>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button className="btn btn-ghost btn-sm" style={{ fontSize: 11, gap: 4 }}><Eye size={12} /> View</button>
                                        <button className="btn btn-primary btn-sm" style={{ fontSize: 11, gap: 4 }}><Pill size={12} /> Prescribe</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
