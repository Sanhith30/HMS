'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, PageHeader } from '@/components/ui';
import { useState } from 'react';
import { Search, Filter, Calendar, Clock, User, MapPin, ChevronRight, Star } from 'lucide-react';
import { DEPARTMENTS } from '@/lib/utils';
import Link from 'next/link';

const doctors = [
    { id: '1', name: 'Dr. Arun Kumar', dept: 'Cardiology', exp: '15 yrs', rating: 4.9, fee: 800, slots: ['09:00', '10:30', '11:00', '14:00', '15:30'] },
    { id: '2', name: 'Dr. Priya Singh', dept: 'Neurology', exp: '12 yrs', rating: 4.8, fee: 900, slots: ['10:00', '11:30', '14:30', '16:00'] },
    { id: '3', name: 'Dr. Ravi Shankar', dept: 'Orthopedics', exp: '20 yrs', rating: 4.7, fee: 700, slots: ['09:30', '11:00', '13:00', '15:00'] },
    { id: '4', name: 'Dr. Meena Patel', dept: 'Pediatrics', exp: '10 yrs', rating: 4.9, fee: 600, slots: ['09:00', '10:00', '14:00', '16:30'] },
    { id: '5', name: 'Dr. Suresh Kumar', dept: 'General Medicine', exp: '18 yrs', rating: 4.6, fee: 500, slots: ['09:00', '10:30', '12:00', '15:00', '17:00'] },
    { id: '6', name: 'Dr. Lakshmi Devi', dept: 'Gynecology', exp: '14 yrs', rating: 4.8, fee: 850, slots: ['10:00', '11:30', '14:00', '15:30'] },
];

const today = new Date();
const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return { date: d, label: d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' }) };
});

export default function BookAppointmentPage() {
    const [selectedDept, setSelectedDept] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);
    const [selectedDate, setSelectedDate] = useState(0);
    const [selectedSlot, setSelectedSlot] = useState('');
    const [reason, setReason] = useState('');
    const [booked, setBooked] = useState(false);
    const [step, setStep] = useState(1); // 1 = select doctor, 2 = pick slot, 3 = confirm

    const filteredDoctors = selectedDept ? doctors.filter(d => d.dept === selectedDept) : doctors;

    const handleBook = () => {
        if (!selectedDoctor || !selectedSlot) return;
        // Save to shared store so admin can approve it
        import('@/lib/store').then(({ saveAppointment, generateId }) => {
            const email = typeof window !== 'undefined' ? localStorage.getItem('demoEmail') ?? 'patient@saveetha.com' : 'patient@saveetha.com';
            const name = typeof window !== 'undefined' ? localStorage.getItem('demoName') ?? 'Demo Patient' : 'Demo Patient';
            saveAppointment({
                id: generateId(),
                patientId: email,
                patientName: name,
                patientEmail: email,
                doctorId: null,
                doctorName: null,
                department: selectedDoctor.dept,
                date: dates[selectedDate].date.toISOString().slice(0, 10),
                time: selectedSlot,
                reason: reason || 'General consultation',
                status: 'pending',
                createdAt: new Date().toISOString(),
                fee: selectedDoctor.fee,
            });
            setBooked(true);
            setTimeout(() => { setBooked(false); setStep(1); setSelectedDoctor(null); setSelectedSlot(''); setReason(''); }, 4000);
        });
    };


    return (
        <DashboardLayout>
            <PageHeader title="Book Appointment" subtitle="Find a doctor and schedule your visit" />

            {booked ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
                    <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                        <span style={{ fontSize: 40 }}>✅</span>
                    </div>
                    <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 8 }}>Appointment Booked!</h2>
                    <p style={{ fontSize: 14, color: '#6B7280' }}>Your appointment with {selectedDoctor?.name} on {dates[selectedDate].label} at {selectedSlot} is confirmed.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: step > 1 ? '1fr 1fr' : '1fr', gap: 20 }}>
                    {/* Step 1: Select Doctor */}
                    <div>
                        <Card style={{ marginBottom: 16 }}>
                            <div style={{ marginBottom: 14 }}>
                                <div style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 10 }}>Filter by Department</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                    <button onClick={() => setSelectedDept('')} className={`badge ${!selectedDept ? 'badge-blue' : 'badge-gray'}`} style={{ cursor: 'pointer', border: 'none', fontSize: 12, padding: '5px 12px' }}>All</button>
                                    {DEPARTMENTS.slice(0, 8).map(d => (
                                        <button key={d} onClick={() => setSelectedDept(d)} className={`badge ${selectedDept === d ? 'badge-blue' : 'badge-gray'}`} style={{ cursor: 'pointer', border: 'none', fontSize: 12, padding: '5px 12px' }}>{d}</button>
                                    ))}
                                </div>
                            </div>
                        </Card>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {filteredDoctors.map((doc) => (
                                <div key={doc.id} onClick={() => { setSelectedDoctor(doc); setStep(2); }} style={{ background: 'white', borderRadius: 14, padding: '16px', border: `2px solid ${selectedDoctor?.id === doc.id ? '#0066FF' : '#E5E7EB'}`, cursor: 'pointer', transition: 'all 0.15s', boxShadow: selectedDoctor?.id === doc.id ? '0 0 0 3px rgba(0,102,255,0.1)' : 'none' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 18, flexShrink: 0 }}>{doc.name.split(' ')[1][0]}</div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{doc.name}</div>
                                            <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{doc.dept} · {doc.exp} experience</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                                                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                                                <span style={{ fontSize: 12, fontWeight: 600, color: '#111827' }}>{doc.rating}</span>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: 16, fontWeight: 800, color: '#0066FF' }}>₹{doc.fee}</div>
                                            <div style={{ fontSize: 11, color: '#9CA3AF' }}>Consultation</div>
                                            <ChevronRight size={16} color="#9CA3AF" style={{ marginTop: 4 }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Step 2: Select Slot */}
                    {step > 1 && selectedDoctor && (
                        <div>
                            <Card style={{ marginBottom: 16 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                                    <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 18 }}>{selectedDoctor.name.split(' ')[1][0]}</div>
                                    <div>
                                        <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>{selectedDoctor.name}</div>
                                        <div style={{ fontSize: 13, color: '#9CA3AF' }}>{selectedDoctor.dept}</div>
                                    </div>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 10 }}>Select Date</div>
                                    <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
                                        {dates.map((d, i) => (
                                            <button key={i} onClick={() => setSelectedDate(i)} style={{ padding: '10px 14px', borderRadius: 10, border: `2px solid ${selectedDate === i ? '#0066FF' : '#E5E7EB'}`, background: selectedDate === i ? '#EBF3FF' : 'white', color: selectedDate === i ? '#0066FF' : '#374151', fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.15s' }}>
                                                {i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.label.split(',')[0]}
                                                <div style={{ fontSize: 10, marginTop: 2, fontWeight: 400 }}>{d.date.getDate()}</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 10 }}>Available Slots</div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                        {selectedDoctor.slots.map((slot) => (
                                            <button key={slot} onClick={() => setSelectedSlot(slot)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 14px', borderRadius: 8, border: `2px solid ${selectedSlot === slot ? '#0066FF' : '#E5E7EB'}`, background: selectedSlot === slot ? '#EBF3FF' : 'white', color: selectedSlot === slot ? '#0066FF' : '#374151', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s' }}>
                                                <Clock size={13} />{slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 8 }}>Reason for Visit</div>
                                    <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Brief description of symptoms or reason..." className="input-field" style={{ resize: 'vertical', minHeight: 80, paddingTop: 10 }} />
                                </div>
                                <div style={{ background: '#F8FAFC', borderRadius: 10, padding: '14px', border: '1px solid #E5E7EB', marginBottom: 16 }}>
                                    <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 6 }}>Booking Summary</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                                        <span style={{ color: '#6B7280' }}>Doctor</span><span style={{ fontWeight: 600 }}>{selectedDoctor.name}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                                        <span style={{ color: '#6B7280' }}>Date</span><span style={{ fontWeight: 600 }}>{dates[selectedDate].label}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                                        <span style={{ color: '#6B7280' }}>Time</span><span style={{ fontWeight: 600 }}>{selectedSlot || 'Not selected'}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginTop: 8, paddingTop: 8, borderTop: '1px solid #E5E7EB' }}>
                                        <span style={{ fontWeight: 700 }}>Consultation Fee</span><span style={{ fontWeight: 800, color: '#0066FF' }}>₹{selectedDoctor.fee}</span>
                                    </div>
                                </div>
                                <button onClick={handleBook} disabled={!selectedSlot} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    Confirm Appointment
                                </button>
                            </Card>
                        </div>
                    )}
                </div>
            )}
        </DashboardLayout>
    );
}
