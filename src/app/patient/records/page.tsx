'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, Card } from '@/components/ui';
import { useState } from 'react';
import { FileText, Download, Eye, FlaskConical, Pill, Activity, Calendar } from 'lucide-react';

const timeline = [
    {
        date: 'Feb 20, 2024', doctor: 'Dr. Arun Kumar', dept: 'Cardiology', type: 'Lab Report',
        title: 'Complete Blood Count', notes: 'All values within normal range. Continue current medication. Follow-up in 3 months.',
        files: ['CBC_Report_Feb2024.pdf'], icon: <FlaskConical size={16} />, color: '#0066FF',
    },
    {
        date: 'Feb 15, 2024', doctor: 'Dr. Arun Kumar', dept: 'Cardiology', type: 'Diagnosis',
        title: 'Hypertension — Stage 1', notes: 'Blood pressure 145/90. Prescribed Amlodipine 5mg OD. Lifestyle modifications advised. Low-sodium diet, 30min daily walk.',
        files: ['Diagnosis_Feb2024.pdf', 'Prescription_Feb2024.pdf'], icon: <Activity size={16} />, color: '#EF4444',
    },
    {
        date: 'Jan 30, 2024', doctor: 'Dr. Meena Patel', dept: 'Radiology', type: 'Imaging',
        title: 'Chest X-Ray (PA View)', notes: 'No significant pathology noted. Lungs clear, heart size normal. No pleural effusion.',
        files: ['CXR_Jan2024.pdf'], icon: <FileText size={16} />, color: '#7C3AED',
    },
    {
        date: 'Jan 15, 2024', doctor: 'Dr. Priya Singh', dept: 'Neurology', type: 'Prescription',
        title: 'Migraine Management', notes: 'Prescribed Sumatriptan 50mg PRN. Topiramate 25mg OD for prevention. Avoid triggers identified.',
        files: ['Prescription_Jan2024.pdf'], icon: <Pill size={16} />, color: '#22C55E',
    },
    {
        date: 'Dec 10, 2023', doctor: 'Dr. Ravi Shankar', dept: 'Orthopedics', type: 'Consultation',
        title: 'Back Pain Assessment', notes: 'Lumbar spondylosis L4-L5. Physiotherapy recommended. NSAID for acute pain. MRI ordered.',
        files: ['Orthopedics_Report_Dec2023.pdf'], icon: <FileText size={16} />, color: '#F59E0B',
    },
];

const typeColors: Record<string, string> = {
    'Lab Report': 'badge-blue',
    'Diagnosis': 'badge-red',
    'Imaging': 'badge-purple',
    'Prescription': 'badge-green',
    'Consultation': 'badge-yellow',
};

export default function MedicalRecordsPage() {
    const [selected, setSelected] = useState<typeof timeline[0] | null>(null);

    return (
        <DashboardLayout>
            <PageHeader title="Medical Records" subtitle="Your complete health history timeline" action={
                <button className="btn btn-secondary btn-sm"><Download size={14} /> Export All</button>
            } />

            <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: 24 }}>
                {/* Timeline */}
                <div>
                    {timeline.map((rec, i) => (
                        <div key={i} className="timeline-item" style={{ marginBottom: 24 }}>
                            <div className="timeline-dot" style={{ background: rec.color }} />
                            <div style={{ background: 'white', borderRadius: 14, padding: '18px', border: `1px solid ${selected?.title === rec.title ? rec.color : '#E5E7EB'}`, cursor: 'pointer', transition: 'all 0.2s', boxShadow: selected?.title === rec.title ? `0 0 0 3px ${rec.color}20` : 'none' }} onClick={() => setSelected(selected?.title === rec.title ? null : rec)}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ width: 36, height: 36, borderRadius: 10, background: `${rec.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: rec.color, flexShrink: 0 }}>{rec.icon}</div>
                                        <div>
                                            <div style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{rec.title}</div>
                                            <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{rec.doctor} · {rec.dept}</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <span className={`badge ${typeColors[rec.type]}`} style={{ fontSize: 10 }}>{rec.type}</span>
                                    </div>
                                </div>
                                <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, margin: '8px 0 12px' }}>{rec.notes.slice(0, 100)}...</p>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#9CA3AF' }}>
                                        <Calendar size={12} />{rec.date}
                                    </div>
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button className="btn btn-ghost btn-sm" style={{ fontSize: 11, gap: 4 }} onClick={e => { e.stopPropagation(); setSelected(rec); }}>
                                            <Eye size={12} /> View
                                        </button>
                                        <button className="btn btn-secondary btn-sm" style={{ fontSize: 11, gap: 4 }} onClick={e => e.stopPropagation()}>
                                            <Download size={12} /> PDF
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Detail Panel */}
                {selected && (
                    <div>
                        <Card elevated style={{ position: 'sticky', top: 80 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid #E5E7EB' }}>
                                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${selected.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: selected.color }}>{selected.icon}</div>
                                <div>
                                    <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>{selected.title}</div>
                                    <span className={`badge ${typeColors[selected.type]}`}>{selected.type}</span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
                                {[
                                    { label: 'Doctor', value: selected.doctor },
                                    { label: 'Department', value: selected.dept },
                                    { label: 'Date', value: selected.date },
                                ].map((f) => (
                                    <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, alignItems: 'center' }}>
                                        <span style={{ color: '#9CA3AF', fontWeight: 500 }}>{f.label}</span>
                                        <span style={{ fontWeight: 600, color: '#111827' }}>{f.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={{ background: '#F8FAFC', borderRadius: 10, padding: '14px', marginBottom: 16 }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 8 }}>Clinical Notes</div>
                                <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7 }}>{selected.notes}</p>
                            </div>
                            <div>
                                <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 10 }}>Attached Files</div>
                                {selected.files.map((file) => (
                                    <div key={file} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: 'white', border: '1px solid #E5E7EB', borderRadius: 8, marginBottom: 6 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <FileText size={14} color="#0066FF" />
                                            <span style={{ fontSize: 12, color: '#374151' }}>{file}</span>
                                        </div>
                                        <button className="btn btn-primary btn-sm" style={{ fontSize: 11, gap: 4 }}><Download size={11} /> Download</button>
                                    </div>
                                ))}
                            </div>
                            <button className="btn btn-ghost btn-sm" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }} onClick={() => setSelected(null)}>Close</button>
                        </Card>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
