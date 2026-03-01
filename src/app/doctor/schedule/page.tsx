'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, Card } from '@/components/ui';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, User, CheckCircle } from 'lucide-react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const scheduleData: Record<string, { time: string; patient: string; type: string; status: string }[]> = {
    Mon: [
        { time: '09:00', patient: 'Ramesh Kumar', type: 'Follow-up', status: 'confirmed' },
        { time: '10:30', patient: 'Sunita Sharma', type: 'Consultation', status: 'confirmed' },
        { time: '02:00', patient: 'Meghana Rao', type: 'Review', status: 'pending' },
    ],
    Tue: [
        { time: '09:30', patient: 'Alwin Peter', type: 'ECG Review', status: 'confirmed' },
        { time: '11:00', patient: 'Kiran Naidu', type: 'Palpitations', status: 'confirmed' },
    ],
    Wed: [
        { time: '10:00', patient: 'Lakshmi Iyer', type: 'Heart Failure Review', status: 'confirmed' },
        { time: '11:30', patient: 'New Patient', type: 'Consultation', status: 'pending' },
        { time: '03:00', patient: 'Ramesh Kumar', type: 'Medication Review', status: 'confirmed' },
    ],
    Thu: [{ time: '09:00', patient: 'Priya Mehta', type: 'Consultation', status: 'confirmed' }],
    Fri: [
        { time: '10:00', patient: 'Sunita Sharma', type: 'Follow-up', status: 'confirmed' },
        { time: '11:30', patient: 'Alwin Peter', type: 'Results Review', status: 'confirmed' },
    ],
    Sat: [{ time: '09:00', patient: 'Walk-in', type: 'Emergency', status: 'pending' }],
    Sun: [],
};

const statusColors: Record<string, string> = { confirmed: '#22C55E', pending: '#F59E0B' };

export default function DoctorSchedulePage() {
    const [selected, setSelected] = useState('Mon');
    const slot = scheduleData[selected] || [];

    return (
        <DashboardLayout>
            <PageHeader title="Schedule View" subtitle="Your weekly appointment calendar" />
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20 }}>
                {/* Weekly Calendar */}
                <Card>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>Week of Mar 4–10, 2024</h3>
                        <div style={{ display: 'flex', gap: 6 }}>
                            <button className="btn btn-ghost btn-sm btn-icon"><ChevronLeft size={16} /></button>
                            <button className="btn btn-ghost btn-sm btn-icon"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 20 }}>
                        {days.map((day, i) => {
                            const count = (scheduleData[day] || []).length;
                            const isSelected = selected === day;
                            return (
                                <button key={day} onClick={() => setSelected(day)} style={{ padding: '12px 6px', borderRadius: 12, border: `2px solid ${isSelected ? '#0066FF' : '#E5E7EB'}`, background: isSelected ? '#EBF3FF' : 'white', cursor: 'pointer', transition: 'all 0.15s', textAlign: 'center' }}>
                                    <div style={{ fontSize: 11, fontWeight: 600, color: isSelected ? '#0066FF' : '#9CA3AF', marginBottom: 4 }}>{day}</div>
                                    <div style={{ fontSize: 16, fontWeight: 800, color: isSelected ? '#0066FF' : '#111827' }}>{4 + i}</div>
                                    {count > 0 && <div style={{ marginTop: 6, width: 20, height: 20, borderRadius: '50%', background: isSelected ? '#0066FF' : '#F3F4F6', color: isSelected ? 'white' : '#374151', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '6px auto 0' }}>{count}</div>}
                                </button>
                            );
                        })}
                    </div>

                    {/* Time slots */}
                    {slot.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF', fontSize: 14 }}>No appointments scheduled for {selected}</div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {slot.map((s, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px', borderRadius: 12, background: '#F8FAFC', border: '1px solid #E5E7EB' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#6B7280', fontSize: 13, fontWeight: 700, width: 60, flexShrink: 0 }}>
                                        <Clock size={13} />{s.time}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{s.patient}</div>
                                        <div style={{ fontSize: 12, color: '#9CA3AF' }}>{s.type}</div>
                                    </div>
                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: statusColors[s.status], flexShrink: 0 }} />
                                    <span style={{ fontSize: 12, color: statusColors[s.status], fontWeight: 600, textTransform: 'capitalize' }}>{s.status}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* Week Summary */}
                <Card>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 20 }}>Weekly Summary</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {days.map((day, i) => {
                            const count = (scheduleData[day] || []).length;
                            const confirmed = (scheduleData[day] || []).filter(s => s.status === 'confirmed').length;
                            return (
                                <div key={day} onClick={() => setSelected(day)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', borderRadius: 10, background: selected === day ? '#EBF3FF' : '#F8FAFC', border: `1px solid ${selected === day ? '#0066FF' : '#E5E7EB'}`, cursor: 'pointer', transition: 'all 0.15s' }}>
                                    <div style={{ width: 40, textAlign: 'center' }}>
                                        <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600 }}>{day}</div>
                                        <div style={{ fontSize: 16, fontWeight: 800, color: '#111827' }}>{4 + i}</div>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ height: 6, background: '#F3F4F6', borderRadius: 3 }}>
                                            <div style={{ height: '100%', borderRadius: 3, background: count > 0 ? '#0066FF' : 'transparent', width: `${(count / 5) * 100}%` }} />
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: count > 0 ? '#111827' : '#9CA3AF' }}>{count}</div>
                                        <div style={{ fontSize: 10, color: '#9CA3AF' }}>{count > 0 ? `${confirmed} confirmed` : 'Free'}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div style={{ marginTop: 20, padding: '16px', background: 'linear-gradient(135deg, #0066FF10, #00B8D910)', borderRadius: 12, border: '1px solid #0066FF20', textAlign: 'center' }}>
                        <div style={{ fontSize: 28, fontWeight: 900, color: '#0066FF' }}>{Object.values(scheduleData).reduce((s, arr) => s + arr.length, 0)}</div>
                        <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Total appointments this week</div>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
