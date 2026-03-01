'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, StatCard, Card } from '@/components/ui';
import { useState } from 'react';
import { FlaskConical, Upload, Download, Eye, Search, Plus, CheckCircle } from 'lucide-react';

const labTests = [
    { id: 'L001', patient: 'Ramesh Kumar', test: 'Complete Blood Count (CBC)', requestedBy: 'Dr. Arun Kumar', date: 'Feb 28, 2024', status: 'completed', result: 'Normal', file: 'CBC_Ramesh_Feb2024.pdf' },
    { id: 'L002', patient: 'Sunita Sharma', test: 'MRI Brain', requestedBy: 'Dr. Priya Singh', date: 'Feb 26, 2024', status: 'pending', result: null, file: null },
    { id: 'L003', patient: 'Alwin Peter', test: 'Lipid Profile', requestedBy: 'Dr. Arun Kumar', date: 'Feb 22, 2024', status: 'completed', result: 'Borderline high cholesterol', file: 'Lipid_Alwin_Feb2024.pdf' },
    { id: 'L004', patient: 'Meghana Rao', test: 'ECG + Echo', requestedBy: 'Dr. Arun Kumar', date: 'Feb 20, 2024', status: 'processing', result: null, file: null },
    { id: 'L005', patient: 'Kiran Naidu', test: 'Thyroid Function Test', requestedBy: 'Dr. Suresh Kumar', date: 'Feb 18, 2024', status: 'completed', result: 'Hypothyroidism detected', file: 'TFT_Kiran_Feb2024.pdf' },
    { id: 'L006', patient: 'Lakshmi Iyer', test: 'HbA1c + Fasting Glucose', requestedBy: 'Dr. Suresh Kumar', date: 'Feb 15, 2024', status: 'completed', result: 'Diabetes confirmed', file: 'Glucose_Lakshmi_Feb2024.pdf' },
];

const statusConfig: Record<string, string> = {
    completed: 'badge-green',
    pending: 'badge-yellow',
    processing: 'badge-blue',
};

export default function LabsPage() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [showAdd, setShowAdd] = useState(false);

    const filtered = labTests.filter(l =>
        (filter === 'all' || l.status === filter) &&
        (l.patient.toLowerCase().includes(search.toLowerCase()) || l.test.toLowerCase().includes(search.toLowerCase()))
    );

    const counts = {
        total: labTests.length,
        completed: labTests.filter(l => l.status === 'completed').length,
        pending: labTests.filter(l => l.status === 'pending').length,
        processing: labTests.filter(l => l.status === 'processing').length,
    };

    return (
        <DashboardLayout>
            <PageHeader title="Laboratory Reports" subtitle="Manage lab tests and results" action={
                <button onClick={() => setShowAdd(!showAdd)} className="btn btn-primary btn-sm"><Plus size={14} /> Request Test</button>
            } />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard title="Total Tests" value={String(counts.total)} icon={<FlaskConical size={22} />} color="#0066FF" />
                <StatCard title="Completed" value={String(counts.completed)} icon={<CheckCircle size={22} />} color="#22C55E" />
                <StatCard title="Pending" value={String(counts.pending)} icon={<FlaskConical size={22} />} color="#F59E0B" />
                <StatCard title="Processing" value={String(counts.processing)} icon={<FlaskConical size={22} />} color="#00B8D9" />
            </div>

            {showAdd && (
                <Card style={{ marginBottom: 20 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Request New Lab Test</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                        <div><label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Patient</label><input className="input-field" placeholder="Patient name / ID" /></div>
                        <div><label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Test Type</label>
                            <select className="input-field">
                                {['Complete Blood Count', 'Lipid Profile', 'Thyroid Function', 'HbA1c', 'Urine Analysis', 'MRI', 'CT Scan', 'X-Ray', 'ECG', 'Echo'].map(t => <option key={t}>{t}</option>)}
                            </select>
                        </div>
                        <div><label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Requested By</label><input className="input-field" placeholder="Doctor name" /></div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                        <button className="btn btn-primary btn-sm">Submit Request</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
                    </div>
                </Card>
            )}

            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                {[['all', 'All'], ['completed', 'Completed'], ['pending', 'Pending'], ['processing', 'Processing']].map(([val, label]) => (
                    <button key={val} onClick={() => setFilter(val)} style={{ padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600, border: `1.5px solid ${filter === val ? '#0066FF' : '#E5E7EB'}`, background: filter === val ? '#EBF3FF' : 'white', color: filter === val ? '#0066FF' : '#6B7280', cursor: 'pointer' }}>{label}</button>
                ))}
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search test or patient..." className="input-field" style={{ paddingLeft: 32, fontSize: 13, width: 240 }} />
                    </div>
                </div>
            </div>

            <div className="table-container" style={{ background: 'white' }}>
                <table>
                    <thead><tr><th>ID</th><th>Patient</th><th>Test</th><th>Requested By</th><th>Date</th><th>Result</th><th>Status</th><th>Report</th></tr></thead>
                    <tbody>
                        {filtered.map(lab => (
                            <tr key={lab.id}>
                                <td style={{ fontSize: 12, fontFamily: 'monospace', color: '#0066FF', fontWeight: 600 }}>#{lab.id}</td>
                                <td style={{ fontSize: 13, fontWeight: 600 }}>{lab.patient}</td>
                                <td style={{ fontSize: 13, color: '#374151', maxWidth: 180 }}>{lab.test}</td>
                                <td style={{ fontSize: 12, color: '#6B7280' }}>{lab.requestedBy}</td>
                                <td style={{ fontSize: 12, color: '#6B7280' }}>{lab.date}</td>
                                <td style={{ fontSize: 12, color: lab.result ? '#374151' : '#9CA3AF' }}>{lab.result || 'Awaiting...'}</td>
                                <td><span className={`badge ${statusConfig[lab.status]}`}>{lab.status}</span></td>
                                <td>
                                    {lab.file ? (
                                        <div style={{ display: 'flex', gap: 6 }}>
                                            <button className="btn btn-ghost btn-sm" style={{ fontSize: 11 }}><Eye size={11} /></button>
                                            <button className="btn btn-secondary btn-sm" style={{ fontSize: 11 }}><Download size={11} /></button>
                                        </div>
                                    ) : lab.status !== 'completed' ? (
                                        <button className="btn btn-primary btn-sm" style={{ fontSize: 11 }}><Upload size={11} /> Upload</button>
                                    ) : <span style={{ color: '#9CA3AF', fontSize: 12 }}>—</span>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
