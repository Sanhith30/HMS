'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, Card } from '@/components/ui';
import { useState } from 'react';
import { Plus, Pill, Trash2, CheckCircle } from 'lucide-react';

const existingRx = [
    { id: 'RX001', patient: 'Ramesh Kumar', medicines: ['Amlodipine 5mg OD', 'Atorvastatin 20mg HS'], date: 'Feb 28', status: 'active', duration: '30 days' },
    { id: 'RX002', patient: 'Sunita Sharma', medicines: ['Metoprolol 25mg BD', 'Aspirin 75mg OD'], date: 'Feb 25', status: 'active', duration: '15 days' },
    { id: 'RX003', patient: 'Alwin Peter', medicines: ['Propranolol 10mg TID'], date: 'Feb 20', status: 'completed', duration: '7 days' },
];

export default function PrescriptionsPage() {
    const [newRx, setNewRx] = useState({ patient: '', diagnosis: '', medicines: [{ name: '', dose: '', freq: '', duration: '' }], notes: '' });
    const [saved, setSaved] = useState(false);

    const addMed = () => setNewRx(prev => ({ ...prev, medicines: [...prev.medicines, { name: '', dose: '', freq: '', duration: '' }] }));
    const removeMed = (i: number) => setNewRx(prev => ({ ...prev, medicines: prev.medicines.filter((_, idx) => idx !== i) }));
    const updateMed = (i: number, field: string, val: string) => setNewRx(prev => ({ ...prev, medicines: prev.medicines.map((m, idx) => idx === i ? { ...m, [field]: val } : m) }));

    const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

    return (
        <DashboardLayout>
            <PageHeader title="Prescription Panel" subtitle="Create and manage patient prescriptions" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {/* New Prescription Form */}
                <Card>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 20 }}>New Prescription</h3>
                    {saved && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 10, padding: '10px 14px', marginBottom: 16 }}>
                            <CheckCircle size={16} color="#22C55E" /><span style={{ fontSize: 13, color: '#16A34A' }}>Prescription saved successfully!</span>
                        </div>
                    )}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Patient Name</label>
                            <input value={newRx.patient} onChange={e => setNewRx(p => ({ ...p, patient: e.target.value }))} placeholder="Select or type patient name" className="input-field" />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Diagnosis</label>
                            <input value={newRx.diagnosis} onChange={e => setNewRx(p => ({ ...p, diagnosis: e.target.value }))} placeholder="Primary diagnosis" className="input-field" />
                        </div>

                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                                <label style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>Medicines</label>
                                <button onClick={addMed} className="btn btn-secondary btn-sm" style={{ fontSize: 11, gap: 4 }}><Plus size={12} /> Add Medicine</button>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {newRx.medicines.map((med, i) => (
                                    <div key={i} style={{ background: '#F8FAFC', borderRadius: 10, padding: '12px', border: '1px solid #E5E7EB' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, alignItems: 'center' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Pill size={14} color="#7C3AED" /><span style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>Medicine {i + 1}</span></div>
                                            {i > 0 && <button onClick={() => removeMed(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444' }}><Trash2 size={14} /></button>}
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                                            <input value={med.name} onChange={e => updateMed(i, 'name', e.target.value)} placeholder="Medicine name" className="input-field" style={{ fontSize: 12 }} />
                                            <input value={med.dose} onChange={e => updateMed(i, 'dose', e.target.value)} placeholder="Dosage (e.g. 5mg)" className="input-field" style={{ fontSize: 12 }} />
                                            <select value={med.freq} onChange={e => updateMed(i, 'freq', e.target.value)} className="input-field" style={{ fontSize: 12 }}>
                                                <option value="">Frequency</option>
                                                {['OD (Once daily)', 'BD (Twice daily)', 'TID (3x daily)', 'QID (4x daily)', 'PRN (As needed)', 'HS (At bedtime)'].map(f => <option key={f}>{f}</option>)}
                                            </select>
                                            <input value={med.duration} onChange={e => updateMed(i, 'duration', e.target.value)} placeholder="Duration (e.g. 30 days)" className="input-field" style={{ fontSize: 12 }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Clinical Notes & Instructions</label>
                            <textarea value={newRx.notes} onChange={e => setNewRx(p => ({ ...p, notes: e.target.value }))} placeholder="Special instructions, diet advice, follow-up date..." className="input-field" style={{ resize: 'vertical', minHeight: 80, paddingTop: 10 }} />
                        </div>

                        <button onClick={handleSave} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            Save Prescription
                        </button>
                    </div>
                </Card>

                {/* Existing Prescriptions */}
                <Card>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 20 }}>Recent Prescriptions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {existingRx.map((rx) => (
                            <div key={rx.id} style={{ background: '#F8FAFC', borderRadius: 12, padding: '16px', border: '1px solid #E5E7EB' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                                    <div>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{rx.patient}</div>
                                        <div style={{ fontSize: 11, color: '#9CA3AF' }}>{rx.id} · {rx.date} · {rx.duration}</div>
                                    </div>
                                    <span className={`badge ${rx.status === 'active' ? 'badge-green' : 'badge-gray'}`}>{rx.status}</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                    {rx.medicines.map((m, j) => (
                                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <Pill size={12} color="#7C3AED" />
                                            <span style={{ fontSize: 12, color: '#374151' }}>{m}</span>
                                        </div>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                                    <button className="btn btn-ghost btn-sm" style={{ fontSize: 11 }}>View</button>
                                    <button className="btn btn-secondary btn-sm" style={{ fontSize: 11 }}>Print</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
