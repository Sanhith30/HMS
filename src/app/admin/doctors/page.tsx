'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/ui';
import {
    Plus, Search, Edit2, Trash2, Star, UserCheck, UserX,
    X, Phone, Mail, Award, Users, Stethoscope, Building2, CheckCircle,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Doctor {
    id: string;
    name: string;
    dept: string;
    specialization: string;
    phone: string;
    email: string;
    experience: string;
    qualification: string;
    status: 'active' | 'inactive' | 'on-leave';
    patients: number;
    rating: number;
    schedule: string;
    assignedPatients: string[];
    joinDate: string;
}

// ─── Initial Data ─────────────────────────────────────────────────────────────
const INITIAL_DOCTORS: Doctor[] = [
    { id: 'D001', name: 'Dr. Arun Kumar', dept: 'Cardiology', specialization: 'Interventional Cardiology', phone: '+91 98765 11111', email: 'arun@saveetha.com', experience: '15 yrs', qualification: 'MD, DM (Cardiology)', status: 'active', patients: 284, rating: 4.9, schedule: 'Mon–Fri 09:00–17:00', assignedPatients: ['P001', 'P004'], joinDate: '2019-03-15' },
    { id: 'D002', name: 'Dr. Priya Singh', dept: 'Neurology', specialization: 'Pediatric Neurology', phone: '+91 98765 22222', email: 'priya@saveetha.com', experience: '12 yrs', qualification: 'MD, DM (Neurology)', status: 'active', patients: 198, rating: 4.8, schedule: 'Mon–Sat 10:00–18:00', assignedPatients: ['P002'], joinDate: '2020-07-01' },
    { id: 'D003', name: 'Dr. Ravi Shankar', dept: 'Orthopaedics', specialization: 'Joint Replacement', phone: '+91 98765 33333', email: 'ravi@saveetha.com', experience: '20 yrs', qualification: 'MS (Ortho), FRCS', status: 'active', patients: 415, rating: 4.7, schedule: 'Tue–Sat 09:00–16:00', assignedPatients: ['P003'], joinDate: '2017-01-10' },
    { id: 'D004', name: 'Dr. Meena Patel', dept: 'Paediatrics', specialization: 'Neonatology', phone: '+91 98765 44444', email: 'meena@saveetha.com', experience: '10 yrs', qualification: 'MD (Paediatrics), PGPN', status: 'active', patients: 320, rating: 4.9, schedule: 'Mon–Fri 08:00–15:00', assignedPatients: [], joinDate: '2021-02-20' },
    { id: 'D005', name: 'Dr. Suresh Kumar', dept: 'General Medicine', specialization: 'Diabetology', phone: '+91 98765 55555', email: 'suresh@saveetha.com', experience: '18 yrs', qualification: 'MD (General Medicine)', status: 'inactive', patients: 520, rating: 4.6, schedule: 'Mon–Thu 09:00–17:00', assignedPatients: [], joinDate: '2016-06-05' },
    { id: 'D006', name: 'Dr. Lakshmi R', dept: 'Obstetrics & Gynaecology', specialization: 'High-Risk Pregnancy', phone: '+91 98765 66666', email: 'lakshmi@saveetha.com', experience: '16 yrs', qualification: 'MS (OBG), FMAS', status: 'active', patients: 389, rating: 4.9, schedule: 'Mon–Sat 08:00–14:00', assignedPatients: [], joinDate: '2018-09-12' },
    { id: 'D007', name: 'Dr. Karthik M', dept: 'Neurosurgery', specialization: 'Spine Surgery', phone: '+91 98765 77777', email: 'karthik@saveetha.com', experience: '13 yrs', qualification: 'MCh (Neurosurgery)', status: 'on-leave', patients: 142, rating: 4.8, schedule: 'Wed–Sun 10:00–18:00', assignedPatients: [], joinDate: '2021-11-01' },
];

const DEPARTMENTS = ['Cardiology', 'Neurology', 'Orthopaedics', 'Paediatrics', 'General Medicine', 'Obstetrics & Gynaecology', 'Neurosurgery', 'Urology', 'Nephrology', 'CTVS', 'Psychiatry', 'ENT', 'Ophthalmology', 'Dermatology', 'Pulmonology', 'Vascular Surgery'];

const EMPTY_FORM = { name: '', dept: 'Cardiology', specialization: '', phone: '', email: '', experience: '', qualification: '', schedule: '', status: 'active' as const };

function statusBadge(status: Doctor['status']) {
    if (status === 'active') return { bg: '#DCFCE7', color: '#16A34A', label: 'Active' };
    if (status === 'on-leave') return { bg: '#FEF9C3', color: '#CA8A04', label: 'On Leave' };
    return { bg: '#FEE2E2', color: '#DC2626', label: 'Inactive' };
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <div style={{ background: 'white', borderRadius: 20, width: '100%', maxWidth: 640, maxHeight: '90vh', overflow: 'auto', boxShadow: '0 24px 80px rgba(0,0,0,0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #F3F4F6' }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#111827' }}>{title}</span>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}><X size={20} /></button>
                </div>
                <div style={{ padding: 24 }}>{children}</div>
            </div>
        </div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function AdminDoctorsPage() {
    const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
    const [search, setSearch] = useState('');
    const [deptFilter, setDeptFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [modal, setModal] = useState<'add' | 'edit' | 'delete' | 'assign' | 'view' | null>(null);
    const [selectedDoc, setSelectedDoc] = useState<Doctor | null>(null);
    const [form, setForm] = useState({ ...EMPTY_FORM });
    const [assignPatient, setAssignPatient] = useState('');
    const [toast, setToast] = useState('');

    const showToast = (msg: string) => {
        setToast(msg);
        setTimeout(() => setToast(''), 3000);
    };

    const filtered = doctors.filter(d => {
        const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
            d.dept.toLowerCase().includes(search.toLowerCase()) ||
            d.specialization.toLowerCase().includes(search.toLowerCase());
        const matchDept = deptFilter === 'all' || d.dept === deptFilter;
        const matchStatus = statusFilter === 'all' || d.status === statusFilter;
        return matchSearch && matchDept && matchStatus;
    });

    // Stats
    const active = doctors.filter(d => d.status === 'active').length;
    const onLeave = doctors.filter(d => d.status === 'on-leave').length;
    const totalPatients = doctors.reduce((s, d) => s + d.patients, 0);
    const avgRating = (doctors.reduce((s, d) => s + d.rating, 0) / doctors.length).toFixed(1);

    // CRUD
    const openAdd = () => { setForm({ ...EMPTY_FORM }); setModal('add'); };
    const openEdit = (d: Doctor) => { setSelectedDoc(d); setForm({ name: d.name, dept: d.dept, specialization: d.specialization, phone: d.phone, email: d.email, experience: d.experience, qualification: d.qualification, schedule: d.schedule, status: d.status }); setModal('edit'); };
    const openDelete = (d: Doctor) => { setSelectedDoc(d); setModal('delete'); };
    const openAssign = (d: Doctor) => { setSelectedDoc(d); setAssignPatient(''); setModal('assign'); };
    const openView = (d: Doctor) => { setSelectedDoc(d); setModal('view'); };

    const handleAdd = () => {
        if (!form.name || !form.email) return;
        const newDoc: Doctor = { ...form, id: 'D' + String(doctors.length + 1).padStart(3, '0'), patients: 0, rating: 0, assignedPatients: [], joinDate: new Date().toISOString().slice(0, 10) };
        setDoctors(prev => [newDoc, ...prev]);
        setModal(null);
        showToast(`✅ Dr. ${form.name} added successfully!`);
    };

    const handleEdit = () => {
        if (!selectedDoc) return;
        setDoctors(prev => prev.map(d => d.id === selectedDoc.id ? { ...d, ...form } : d));
        setModal(null);
        showToast('✅ Doctor profile updated!');
    };

    const handleDelete = () => {
        if (!selectedDoc) return;
        setDoctors(prev => prev.filter(d => d.id !== selectedDoc.id));
        setModal(null);
        showToast(`🗑️ ${selectedDoc.name} removed.`);
    };

    const handleToggleStatus = (doc: Doctor) => {
        const next = doc.status === 'active' ? 'inactive' : 'active';
        setDoctors(prev => prev.map(d => d.id === doc.id ? { ...d, status: next } : d));
        showToast(`${next === 'active' ? '✅ Activated' : '⏸️ Deactivated'}: ${doc.name}`);
    };

    const handleAssign = () => {
        if (!selectedDoc || !assignPatient.trim()) return;
        setDoctors(prev => prev.map(d => d.id === selectedDoc.id
            ? { ...d, assignedPatients: [...d.assignedPatients, assignPatient.trim()], patients: d.patients + 1 }
            : d));
        setModal(null);
        showToast(`✅ Patient ${assignPatient} assigned to ${selectedDoc.name}`);
    };

    const handleUnassign = (docId: string, patId: string) => {
        setDoctors(prev => prev.map(d => d.id === docId
            ? { ...d, assignedPatients: d.assignedPatients.filter(p => p !== patId), patients: Math.max(0, d.patients - 1) }
            : d));
        showToast(`Patient ${patId} unassigned.`);
    };

    const FormField = ({ label, children }: { label: string; children: React.ReactNode }) => (
        <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 5 }}>{label}</label>
            {children}
        </div>
    );

    return (
        <DashboardLayout>
            {/* Toast */}
            {toast && (
                <div style={{ position: 'fixed', top: 20, right: 24, background: '#111827', color: 'white', borderRadius: 10, padding: '12px 20px', fontSize: 13, fontWeight: 600, zIndex: 2000, boxShadow: '0 8px 24px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: 8 }}>
                    {toast}
                </div>
            )}

            <PageHeader
                title="Doctor Management"
                subtitle={`${doctors.length} registered doctors · ${active} active`}
                action={
                    <div style={{ display: 'flex', gap: 8 }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, dept..." className="input-field" style={{ paddingLeft: 32, fontSize: 13, width: 200 }} />
                        </div>
                        <button onClick={openAdd} className="btn btn-primary btn-sm"><Plus size={14} /> Add Doctor</button>
                    </div>
                }
            />

            {/* ── STAT CARDS ── */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                {[
                    { label: 'Total Doctors', value: doctors.length, icon: <Stethoscope size={20} />, color: '#0066FF' },
                    { label: 'Active', value: active, icon: <UserCheck size={20} />, color: '#22C55E' },
                    { label: 'On Leave', value: onLeave, icon: <UserX size={20} />, color: '#F59E0B' },
                    { label: 'Total Patients', value: totalPatients, icon: <Users size={20} />, color: '#7C3AED' },
                ].map((s, i) => (
                    <div key={i} style={{ background: 'white', borderRadius: 14, padding: '18px 20px', border: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 500 }}>{s.label}</div>
                            <div style={{ fontSize: 28, fontWeight: 900, color: '#111827', letterSpacing: '-0.5px' }}>{s.value}</div>
                        </div>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
                    </div>
                ))}
            </div>

            {/* ── FILTERS ── */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                {['all', 'active', 'inactive', 'on-leave'].map(s => (
                    <button key={s} onClick={() => setStatusFilter(s)} style={{ padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, border: `1.5px solid ${statusFilter === s ? '#0066FF' : '#E5E7EB'}`, background: statusFilter === s ? '#EBF3FF' : 'white', color: statusFilter === s ? '#0066FF' : '#6B7280', cursor: 'pointer', textTransform: 'capitalize' }}>{s === 'all' ? 'All' : s.replace('-', ' ')}</button>
                ))}
                <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} className="input-field" style={{ fontSize: 12, padding: '6px 12px', marginLeft: 8 }}>
                    <option value="all">All Departments</option>
                    {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                </select>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, color: '#6B7280', fontSize: 12 }}>
                    <Star size={13} color="#F59E0B" fill="#F59E0B" /> Avg. Rating: <strong style={{ color: '#111827' }}>{avgRating}</strong>
                </div>
            </div>

            {/* ── TABLE ── */}
            <div style={{ background: 'white', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ background: '#F8FAFC' }}>
                            <tr>
                                {['Doctor', 'Department', 'Qualification', 'Experience', 'Patients', 'Rating', 'Schedule', 'Status', 'Actions'].map(h => (
                                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={9} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 14 }}>No doctors found</td></tr>
                            ) : filtered.map((doc) => {
                                const badge = statusBadge(doc.status);
                                return (
                                    <tr key={doc.id} style={{ borderTop: '1px solid #F3F4F6' }}>
                                        <td style={{ padding: '14px 16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14, flexShrink: 0 }}>
                                                    {doc.name.split(' ')[1]?.[0] ?? '?'}
                                                </div>
                                                <div>
                                                    <button onClick={() => openView(doc)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#0066FF', display: 'block', textAlign: 'left' }}>{doc.name}</button>
                                                    <div style={{ fontSize: 11, color: '#9CA3AF' }}>{doc.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '14px 16px' }}><span style={{ display: 'inline-block', background: '#EBF3FF', color: '#1E40AF', borderRadius: 6, padding: '3px 8px', fontSize: 11, fontWeight: 700 }}>{doc.dept}</span></td>
                                        <td style={{ padding: '14px 16px', fontSize: 12, color: '#374151' }}>{doc.qualification}</td>
                                        <td style={{ padding: '14px 16px', fontSize: 13, color: '#374151' }}>{doc.experience}</td>
                                        <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 700, color: '#111827' }}>{doc.patients}</td>
                                        <td style={{ padding: '14px 16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                                                <span style={{ fontSize: 13, fontWeight: 700 }}>{doc.rating || '—'}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '14px 16px', fontSize: 11, color: '#6B7280', maxWidth: 140, lineHeight: 1.4 }}>{doc.schedule}</td>
                                        <td style={{ padding: '14px 16px' }}>
                                            <span style={{ display: 'inline-block', background: badge.bg, color: badge.color, borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>{badge.label}</span>
                                        </td>
                                        <td style={{ padding: '14px 16px' }}>
                                            <div style={{ display: 'flex', gap: 5 }}>
                                                <button title="Edit" onClick={() => openEdit(doc)} style={{ padding: '5px 8px', borderRadius: 7, border: '1px solid #E5E7EB', background: 'white', cursor: 'pointer', color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600 }}><Edit2 size={12} /></button>
                                                <button title="Assign Patient" onClick={() => openAssign(doc)} style={{ padding: '5px 8px', borderRadius: 7, border: '1px solid #BFDBFE', background: '#EBF3FF', cursor: 'pointer', color: '#0066FF', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600 }}><UserCheck size={12} /> Assign</button>
                                                <button title={doc.status === 'active' ? 'Deactivate' : 'Activate'} onClick={() => handleToggleStatus(doc)} style={{ padding: '5px 8px', borderRadius: 7, border: `1px solid ${doc.status === 'active' ? '#FECACA' : '#BBF7D0'}`, background: doc.status === 'active' ? '#FEF2F2' : '#F0FDF4', cursor: 'pointer', color: doc.status === 'active' ? '#DC2626' : '#16A34A', fontSize: 11, fontWeight: 600 }}>
                                                    {doc.status === 'active' ? <UserX size={12} /> : <UserCheck size={12} />}
                                                </button>
                                                <button title="Delete" onClick={() => openDelete(doc)} style={{ padding: '5px 8px', borderRadius: 7, border: '1px solid #FECACA', background: '#FEF2F2', cursor: 'pointer', color: '#DC2626', display: 'flex', alignItems: 'center' }}><Trash2 size={12} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ══════════ MODALS ══════════ */}

            {/* ADD DOCTOR */}
            {modal === 'add' && (
                <Modal title="Add New Doctor" onClose={() => setModal(null)}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                        <FormField label="Full Name *"><input className="input-field" placeholder="Dr. Full Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
                        <FormField label="Email *"><input className="input-field" type="email" placeholder="doctor@saveetha.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></FormField>
                        <FormField label="Phone"><input className="input-field" placeholder="+91 98765 XXXXX" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} /></FormField>
                        <FormField label="Department">
                            <select className="input-field" value={form.dept} onChange={e => setForm(f => ({ ...f, dept: e.target.value }))}>
                                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                            </select>
                        </FormField>
                        <FormField label="Specialization"><input className="input-field" placeholder="e.g. Interventional Cardiology" value={form.specialization} onChange={e => setForm(f => ({ ...f, specialization: e.target.value }))} /></FormField>
                        <FormField label="Qualification"><input className="input-field" placeholder="e.g. MD, DM (Cardiology)" value={form.qualification} onChange={e => setForm(f => ({ ...f, qualification: e.target.value }))} /></FormField>
                        <FormField label="Experience"><input className="input-field" placeholder="e.g. 10 yrs" value={form.experience} onChange={e => setForm(f => ({ ...f, experience: e.target.value }))} /></FormField>
                        <FormField label="Schedule"><input className="input-field" placeholder="e.g. Mon–Fri 09:00–17:00" value={form.schedule} onChange={e => setForm(f => ({ ...f, schedule: e.target.value }))} /></FormField>
                        <FormField label="Status">
                            <select className="input-field" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Doctor['status'] }))}>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="on-leave">On Leave</option>
                            </select>
                        </FormField>
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleAdd}>Create Doctor Profile</button>
                        <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
                    </div>
                </Modal>
            )}

            {/* EDIT DOCTOR */}
            {modal === 'edit' && selectedDoc && (
                <Modal title={`Edit — ${selectedDoc.name}`} onClose={() => setModal(null)}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                        <FormField label="Full Name"><input className="input-field" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
                        <FormField label="Email"><input className="input-field" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></FormField>
                        <FormField label="Phone"><input className="input-field" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} /></FormField>
                        <FormField label="Department">
                            <select className="input-field" value={form.dept} onChange={e => setForm(f => ({ ...f, dept: e.target.value }))}>
                                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                            </select>
                        </FormField>
                        <FormField label="Specialization"><input className="input-field" value={form.specialization} onChange={e => setForm(f => ({ ...f, specialization: e.target.value }))} /></FormField>
                        <FormField label="Qualification"><input className="input-field" value={form.qualification} onChange={e => setForm(f => ({ ...f, qualification: e.target.value }))} /></FormField>
                        <FormField label="Experience"><input className="input-field" value={form.experience} onChange={e => setForm(f => ({ ...f, experience: e.target.value }))} /></FormField>
                        <FormField label="Schedule"><input className="input-field" value={form.schedule} onChange={e => setForm(f => ({ ...f, schedule: e.target.value }))} /></FormField>
                        <FormField label="Status">
                            <select className="input-field" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Doctor['status'] }))}>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="on-leave">On Leave</option>
                            </select>
                        </FormField>
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleEdit}>Save Changes</button>
                        <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
                    </div>
                </Modal>
            )}

            {/* VIEW DOCTOR */}
            {modal === 'view' && selectedDoc && (
                <Modal title="Doctor Profile" onClose={() => setModal(null)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, padding: 20, background: 'linear-gradient(135deg, #0a1628, #0d2250)', borderRadius: 16, color: 'white' }}>
                        <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 900 }}>{selectedDoc.name.split(' ')[1]?.[0] ?? '?'}</div>
                        <div>
                            <div style={{ fontSize: 18, fontWeight: 800 }}>{selectedDoc.name}</div>
                            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>{selectedDoc.specialization} · {selectedDoc.dept}</div>
                            <div style={{ fontSize: 11, color: '#00B8D9', marginTop: 4 }}>{selectedDoc.qualification}</div>
                        </div>
                        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                            <div style={{ fontSize: 24, fontWeight: 900 }}>{selectedDoc.patients}</div>
                            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>Total Patients</div>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                        {[
                            { icon: <Mail size={14} />, label: 'Email', value: selectedDoc.email },
                            { icon: <Phone size={14} />, label: 'Phone', value: selectedDoc.phone },
                            { icon: <Award size={14} />, label: 'Experience', value: selectedDoc.experience },
                            { icon: <Building2 size={14} />, label: 'Schedule', value: selectedDoc.schedule },
                            { icon: <Star size={14} />, label: 'Rating', value: selectedDoc.rating ? `${selectedDoc.rating} / 5` : 'N/A' },
                            { icon: <CheckCircle size={14} />, label: 'Joined', value: selectedDoc.joinDate },
                        ].map((row, i) => (
                            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 14px', background: '#F8FAFC', borderRadius: 10, border: '1px solid #E5E7EB' }}>
                                <div style={{ color: '#0066FF', flexShrink: 0, marginTop: 1 }}>{row.icon}</div>
                                <div><div style={{ fontSize: 10, color: '#9CA3AF', fontWeight: 600 }}>{row.label}</div><div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{row.value || '—'}</div></div>
                            </div>
                        ))}
                    </div>
                    {selectedDoc.assignedPatients.length > 0 && (
                        <div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 10 }}>Assigned Patients</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {selectedDoc.assignedPatients.map(p => (
                                    <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#EBF3FF', border: '1px solid #BFDBFE', borderRadius: 8, padding: '4px 10px', fontSize: 12, fontWeight: 600, color: '#1E40AF' }}>
                                        {p}
                                        <button onClick={() => { handleUnassign(selectedDoc.id, p); setModal(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', fontSize: 14, lineHeight: 1, padding: 0 }}>×</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { openEdit(selectedDoc); }}>Edit Profile</button>
                        <button className="btn btn-ghost" onClick={() => { openAssign(selectedDoc); }}>Assign Patient</button>
                        <button className="btn btn-ghost" onClick={() => setModal(null)}>Close</button>
                    </div>
                </Modal>
            )}

            {/* ASSIGN PATIENT */}
            {modal === 'assign' && selectedDoc && (
                <Modal title={`Assign Patient → ${selectedDoc.name}`} onClose={() => setModal(null)}>
                    <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 16 }}>Enter the Patient ID to assign to <strong>{selectedDoc.name}</strong> ({selectedDoc.dept})</p>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Patient ID</label>
                        <input className="input-field" placeholder="e.g. P001" value={assignPatient} onChange={e => setAssignPatient(e.target.value)} />
                    </div>
                    {selectedDoc.assignedPatients.length > 0 && (
                        <div style={{ marginBottom: 16 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 8 }}>Currently Assigned</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {selectedDoc.assignedPatients.map(p => (
                                    <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#EBF3FF', borderRadius: 6, padding: '3px 10px', fontSize: 12, fontWeight: 600, color: '#1E40AF' }}>
                                        {p}
                                        <button onClick={() => handleUnassign(selectedDoc.id, p)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', fontSize: 14, lineHeight: 1, padding: 0 }}>×</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <div style={{ display: 'flex', gap: 10 }}>
                        <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleAssign}>Assign Patient</button>
                        <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
                    </div>
                </Modal>
            )}

            {/* DELETE CONFIRM */}
            {modal === 'delete' && selectedDoc && (
                <Modal title="Confirm Removal" onClose={() => setModal(null)}>
                    <div style={{ textAlign: 'center', padding: '20px 0' }}>
                        <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
                        <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 8 }}>Remove {selectedDoc.name}?</div>
                        <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24, lineHeight: 1.6 }}>
                            This will permanently remove this doctor from the system.<br />
                            <strong style={{ color: '#EF4444' }}>This action cannot be undone.</strong>
                        </p>
                        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                            <button className="btn btn-ghost" onClick={() => setModal(null)} style={{ minWidth: 120 }}>Cancel</button>
                            <button onClick={handleDelete} style={{ minWidth: 140, padding: '10px 20px', background: '#EF4444', color: 'white', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Yes, Remove</button>
                        </div>
                    </div>
                </Modal>
            )}
        </DashboardLayout>
    );
}
