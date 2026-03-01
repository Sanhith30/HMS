'use client';

import React, { useState, useEffect, useCallback } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/ui';
import { CheckCircle, XCircle, UserCheck, Clock, Calendar, RefreshCw, X } from 'lucide-react';
import { getAppointments, approveAndAssign, rejectAppointment, type Appointment } from '@/lib/store';

const DOCTORS = [
    { id: 'arun@saveetha.com', name: 'Dr. Arun Kumar', dept: 'Cardiology' },
    { id: 'priya@saveetha.com', name: 'Dr. Priya Singh', dept: 'Neurology' },
    { id: 'ravi@saveetha.com', name: 'Dr. Ravi Shankar', dept: 'Orthopaedics' },
    { id: 'meena@saveetha.com', name: 'Dr. Meena Patel', dept: 'Paediatrics' },
    { id: 'suresh@saveetha.com', name: 'Dr. Suresh Kumar', dept: 'General Medicine' },
    { id: 'lakshmi@saveetha.com', name: 'Dr. Lakshmi R', dept: 'Obstetrics & Gynaecology' },
    { id: 'karthik@saveetha.com', name: 'Dr. Karthik M', dept: 'Neurosurgery' },
];

function Badge({ status }: { status: Appointment['status'] }) {
    const map = {
        pending: { bg: '#FEF9C3', color: '#CA8A04', label: 'Pending' },
        approved: { bg: '#DCFCE7', color: '#16A34A', label: 'Approved' },
        rejected: { bg: '#FEE2E2', color: '#DC2626', label: 'Rejected' },
        completed: { bg: '#EBF3FF', color: '#1E40AF', label: 'Completed' },
    };
    const b = map[status];
    return <span style={{ background: b.bg, color: b.color, borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>{b.label}</span>;
}

export default function AdminAppointmentsPage() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
    const [assignModal, setAssignModal] = useState<Appointment | null>(null);
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [toast, setToast] = useState('');

    const load = useCallback(() => setAppointments(getAppointments()), []);

    useEffect(() => { load(); }, [load]);

    const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

    const filtered = appointments.filter(a => filter === 'all' || a.status === filter);

    const stats = {
        total: appointments.length,
        pending: appointments.filter(a => a.status === 'pending').length,
        approved: appointments.filter(a => a.status === 'approved').length,
        rejected: appointments.filter(a => a.status === 'rejected').length,
    };

    const handleApprove = (appt: Appointment) => {
        setSelectedDoctor('');
        setAssignModal(appt);
    };

    const handleAssignConfirm = () => {
        if (!assignModal || !selectedDoctor) return;
        const doc = DOCTORS.find(d => d.id === selectedDoctor);
        if (!doc) return;
        approveAndAssign(assignModal.id, doc.id, doc.name);
        load();
        setAssignModal(null);
        showToast(`✅ Appointment approved & assigned to ${doc.name}`);
    };

    const handleReject = (appt: Appointment) => {
        rejectAppointment(appt.id);
        load();
        showToast(`❌ Appointment rejected for ${appt.patientName}`);
    };

    return (
        <DashboardLayout>
            {toast && (
                <div style={{ position: 'fixed', top: 20, right: 24, background: '#111827', color: 'white', borderRadius: 10, padding: '12px 20px', fontSize: 13, fontWeight: 600, zIndex: 2000, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
                    {toast}
                </div>
            )}

            <PageHeader
                title="Appointment Requests"
                subtitle={`${stats.pending} pending · ${stats.approved} approved`}
                action={
                    <button onClick={load} className="btn btn-ghost btn-sm"><RefreshCw size={14} /> Refresh</button>
                }
            />

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                {[
                    { label: 'Total', value: stats.total, color: '#0066FF', icon: <Calendar size={20} /> },
                    { label: 'Pending', value: stats.pending, color: '#F59E0B', icon: <Clock size={20} /> },
                    { label: 'Approved', value: stats.approved, color: '#22C55E', icon: <CheckCircle size={20} /> },
                    { label: 'Rejected', value: stats.rejected, color: '#EF4444', icon: <XCircle size={20} /> },
                ].map((s, i) => (
                    <div key={i} style={{ background: 'white', borderRadius: 14, padding: '18px 20px', border: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: 12, color: '#9CA3AF' }}>{s.label}</div>
                            <div style={{ fontSize: 28, fontWeight: 900, color: '#111827' }}>{s.value}</div>
                        </div>
                        <div style={{ color: s.color, background: `${s.color}15`, width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                    </div>
                ))}
            </div>

            {/* Filter tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
                    <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 16px', borderRadius: 8, fontSize: 12, fontWeight: 600, border: `1.5px solid ${filter === f ? '#0066FF' : '#E5E7EB'}`, background: filter === f ? '#EBF3FF' : 'white', color: filter === f ? '#0066FF' : '#6B7280', cursor: 'pointer', textTransform: 'capitalize' }}>
                        {f}
                    </button>
                ))}
            </div>

            {/* Empty state */}
            {filtered.length === 0 && (
                <div style={{ background: 'white', borderRadius: 16, padding: '60px', textAlign: 'center', border: '1px solid #E5E7EB' }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 8 }}>No appointments yet</div>
                    <p style={{ fontSize: 13, color: '#9CA3AF' }}>When patients book appointments, they'll appear here for your review.</p>
                </div>
            )}

            {/* Table */}
            {filtered.length > 0 && (
                <div style={{ background: 'white', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ background: '#F8FAFC' }}>
                            <tr>
                                {['Patient', 'Department', 'Date & Time', 'Reason', 'Assigned Doctor', 'Status', 'Actions'].map(h => (
                                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(appt => (
                                <tr key={appt.id} style={{ borderTop: '1px solid #F3F4F6' }}>
                                    <td style={{ padding: '14px 16px' }}>
                                        <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{appt.patientName}</div>
                                        <div style={{ fontSize: 11, color: '#9CA3AF' }}>{appt.patientEmail}</div>
                                        <div style={{ fontSize: 10, color: '#D1D5DB', fontFamily: 'monospace' }}>{appt.id}</div>
                                    </td>
                                    <td style={{ padding: '14px 16px' }}>
                                        <span style={{ background: '#EBF3FF', color: '#1E40AF', borderRadius: 6, padding: '3px 8px', fontSize: 11, fontWeight: 700 }}>{appt.department}</span>
                                    </td>
                                    <td style={{ padding: '14px 16px', fontSize: 13, color: '#374151' }}>
                                        <div style={{ fontWeight: 600 }}>{appt.date}</div>
                                        <div style={{ color: '#9CA3AF', fontSize: 12 }}>{appt.time}</div>
                                    </td>
                                    <td style={{ padding: '14px 16px', fontSize: 12, color: '#6B7280', maxWidth: 160 }}>{appt.reason}</td>
                                    <td style={{ padding: '14px 16px', fontSize: 13, color: appt.doctorName ? '#111827' : '#9CA3AF', fontWeight: appt.doctorName ? 600 : 400 }}>
                                        {appt.doctorName || '— not assigned —'}
                                    </td>
                                    <td style={{ padding: '14px 16px' }}><Badge status={appt.status} /></td>
                                    <td style={{ padding: '14px 16px' }}>
                                        {appt.status === 'pending' && (
                                            <div style={{ display: 'flex', gap: 6 }}>
                                                <button onClick={() => handleApprove(appt)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 8, border: '1px solid #BBF7D0', background: '#F0FDF4', color: '#16A34A', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                                                    <UserCheck size={13} /> Approve & Assign
                                                </button>
                                                <button onClick={() => handleReject(appt)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 8, border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                                                    <XCircle size={13} /> Reject
                                                </button>
                                            </div>
                                        )}
                                        {appt.status !== 'pending' && (
                                            <span style={{ fontSize: 12, color: '#9CA3AF' }}>—</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Assign Doctor Modal */}
            {assignModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                    <div style={{ background: 'white', borderRadius: 20, width: '100%', maxWidth: 520, boxShadow: '0 24px 80px rgba(0,0,0,0.2)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #F3F4F6' }}>
                            <span style={{ fontSize: 16, fontWeight: 800, color: '#111827' }}>Assign Doctor</span>
                            <button onClick={() => setAssignModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}><X size={20} /></button>
                        </div>
                        <div style={{ padding: 24 }}>
                            {/* Appointment Summary */}
                            <div style={{ background: '#F8FAFC', borderRadius: 12, padding: 16, marginBottom: 20, border: '1px solid #E5E7EB' }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 8 }}>Appointment Details</div>
                                <div style={{ fontSize: 13, color: '#111827', fontWeight: 600 }}>{assignModal.patientName}</div>
                                <div style={{ fontSize: 12, color: '#9CA3AF' }}>{assignModal.department} · {assignModal.date} at {assignModal.time}</div>
                                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Reason: {assignModal.reason}</div>
                            </div>

                            <div style={{ marginBottom: 20 }}>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Select Doctor *</label>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    {DOCTORS.map(doc => (
                                        <label key={doc.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 10, border: `2px solid ${selectedDoctor === doc.id ? '#0066FF' : '#E5E7EB'}`, background: selectedDoctor === doc.id ? '#EBF3FF' : 'white', cursor: 'pointer', transition: 'all 0.15s' }}>
                                            <input type="radio" name="doctor" value={doc.id} checked={selectedDoctor === doc.id} onChange={() => setSelectedDoctor(doc.id)} style={{ accentColor: '#0066FF' }} />
                                            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14, flexShrink: 0 }}>
                                                {doc.name.split(' ')[1][0]}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{doc.name}</div>
                                                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{doc.dept}</div>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 10 }}>
                                <button onClick={handleAssignConfirm} disabled={!selectedDoctor} style={{ flex: 1, padding: '12px', background: selectedDoctor ? '#0066FF' : '#D1D5DB', color: 'white', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: selectedDoctor ? 'pointer' : 'not-allowed' }}>
                                    ✅ Approve & Assign Doctor
                                </button>
                                <button onClick={() => setAssignModal(null)} className="btn btn-ghost">Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
