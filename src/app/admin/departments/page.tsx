'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, Card } from '@/components/ui';
import { useState } from 'react';
import { Plus, Building2, Users, Stethoscope, Edit2 } from 'lucide-react';
import { DEPARTMENTS } from '@/lib/utils';

const departments = [
    { name: 'Cardiology', head: 'Dr. Arun Kumar', doctors: 8, patients: 284, beds: 40, icon: '❤️', color: '#EF4444' },
    { name: 'Neurology', head: 'Dr. Priya Singh', doctors: 6, patients: 198, beds: 30, icon: '🧠', color: '#7C3AED' },
    { name: 'Orthopedics', head: 'Dr. Ravi Shankar', doctors: 7, patients: 320, beds: 50, icon: '🦴', color: '#F59E0B' },
    { name: 'Pediatrics', head: 'Dr. Meena Patel', doctors: 9, patients: 415, beds: 60, icon: '👶', color: '#22C55E' },
    { name: 'General Medicine', head: 'Dr. Suresh Kumar', doctors: 12, patients: 520, beds: 80, icon: '🩺', color: '#0066FF' },
    { name: 'Radiology', head: 'Dr. Kavitha Rao', doctors: 4, patients: 180, beds: 10, icon: '🔬', color: '#00B8D9' },
    { name: 'Gynecology', head: 'Dr. Lakshmi Devi', doctors: 5, patients: 210, beds: 35, icon: '🌸', color: '#EC4899' },
    { name: 'Emergency', head: 'Dr. Vikram Nair', doctors: 15, patients: 890, beds: 25, icon: '🚨', color: '#EF4444' },
];

export default function DepartmentsPage() {
    const [showForm, setShowForm] = useState(false);

    return (
        <DashboardLayout>
            <PageHeader title="Departments" subtitle={`${departments.length} active departments`} action={
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary btn-sm"><Plus size={14} /> Add Department</button>
            } />

            {showForm && (
                <div style={{ background: 'white', borderRadius: 14, padding: 24, border: '1px solid #E5E7EB', marginBottom: 24 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 16 }}>Add New Department</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                        <div><label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Department Name</label><input className="input-field" placeholder="e.g. Urology" /></div>
                        <div><label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Department Head</label>
                            <select className="input-field"><option>Select Doctor</option></select>
                        </div>
                        <div><label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Number of Beds</label><input className="input-field" type="number" placeholder="e.g. 40" /></div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                        <button className="btn btn-primary btn-sm">Save Department</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
                    </div>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                {departments.map((dept, i) => (
                    <div key={i} style={{ background: 'white', borderRadius: 16, padding: '20px', border: '1px solid #E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.2s' }} className="card">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                            <div style={{ fontSize: 28 }}>{dept.icon}</div>
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}><Edit2 size={14} /></button>
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 4 }}>{dept.name}</div>
                        <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 14 }}>Head: {dept.head}</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                            <div style={{ textAlign: 'center', background: '#F8FAFC', borderRadius: 8, padding: '8px 4px' }}>
                                <div style={{ fontSize: 16, fontWeight: 800, color: dept.color }}>{dept.doctors}</div>
                                <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>Doctors</div>
                            </div>
                            <div style={{ textAlign: 'center', background: '#F8FAFC', borderRadius: 8, padding: '8px 4px' }}>
                                <div style={{ fontSize: 16, fontWeight: 800, color: '#0066FF' }}>{dept.patients}</div>
                                <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>Patients</div>
                            </div>
                            <div style={{ textAlign: 'center', background: '#F8FAFC', borderRadius: 8, padding: '8px 4px' }}>
                                <div style={{ fontSize: 16, fontWeight: 800, color: '#22C55E' }}>{dept.beds}</div>
                                <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>Beds</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
}
