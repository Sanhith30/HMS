'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, Card } from '@/components/ui';
import { useAuth } from '@/lib/auth-context';
import { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Droplets, Edit2, Save, Shield } from 'lucide-react';
import { BLOOD_GROUPS } from '@/lib/utils';

export default function PatientProfilePage() {
    const { user } = useAuth();
    const [editing, setEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: user?.name || 'Patient Name',
        email: user?.email || 'patient@email.com',
        phone: '+91 98765 43210',
        dob: '1985-03-15',
        gender: 'Male',
        bloodGroup: 'O+',
        address: '42 Main Street, Chennai, Tamil Nadu',
        emergencyContact: '+91 98765 99999',
        allergies: 'Penicillin, Sulfa drugs',
        chronicConditions: 'Hypertension, Type 2 Diabetes',
        insuranceProvider: 'Star Health Insurance',
        insuranceId: 'SH-2024-001234',
    });

    const handleChange = (field: string, value: string) => {
        setProfile(p => ({ ...p, [field]: value }));
    };

    const Field = ({ label, value, field, type = 'text', icon }: { label: string; value: string; field: string; type?: string; icon: React.ReactNode }) => (
        <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#9CA3AF', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
            {editing ? (
                <input type={type} value={value} onChange={e => handleChange(field, e.target.value)} className="input-field" />
            ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0' }}>
                    <span style={{ color: '#9CA3AF', flexShrink: 0 }}>{icon}</span>
                    <span style={{ fontSize: 14, color: '#111827', fontWeight: 500 }}>{value || '—'}</span>
                </div>
            )}
        </div>
    );

    return (
        <DashboardLayout>
            <PageHeader title="My Profile" subtitle="Manage your personal and medical information" action={
                <button onClick={() => setEditing(!editing)} className={editing ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} style={{ gap: 6 }}>
                    {editing ? <><Save size={14} /> Save Changes</> : <><Edit2 size={14} /> Edit Profile</>}
                </button>
            } />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 24 }}>
                {/* Profile Summary Card */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <Card style={{ textAlign: 'center' }}>
                        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(0,102,255,0.25)' }}>
                            <User size={36} color="white" />
                        </div>
                        <div style={{ fontSize: 18, fontWeight: 800, color: '#111827', marginBottom: 4 }}>{profile.name}</div>
                        <div style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 16 }}>{profile.email}</div>
                        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <span className="badge badge-blue">Patient</span>
                            <span className="badge badge-red">{profile.bloodGroup}</span>
                        </div>
                        <div style={{ marginTop: 16, padding: '12px', background: '#F8FAFC', borderRadius: 10, border: '1px solid #E5E7EB' }}>
                            <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 2 }}>Patient ID</div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: '#0066FF', fontFamily: 'monospace' }}>{user?.uid?.slice(0, 10).toUpperCase() || 'P-00000001'}</div>
                        </div>
                    </Card>

                    <Card>
                        <h4 style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Shield size={14} color="#22C55E" /> Insurance Details
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            <div>
                                <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 2 }}>Provider</div>
                                <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{profile.insuranceProvider}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 2 }}>Policy ID</div>
                                <div style={{ fontSize: 13, fontFamily: 'monospace', color: '#0066FF', fontWeight: 600 }}>{profile.insuranceId}</div>
                            </div>
                            <span className="badge badge-green" style={{ fontSize: 10, width: 'fit-content' }}>Active Coverage</span>
                        </div>
                    </Card>
                </div>

                {/* Detailed Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <Card>
                        <h4 style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid #F3F4F6' }}>Personal Information</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                            <Field label="Full Name" value={profile.name} field="name" icon={<User size={15} />} />
                            <Field label="Email Address" value={profile.email} field="email" type="email" icon={<Mail size={15} />} />
                            <Field label="Phone Number" value={profile.phone} field="phone" icon={<Phone size={15} />} />
                            <Field label="Date of Birth" value={profile.dob} field="dob" type="date" icon={<Calendar size={15} />} />
                            <div>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#9CA3AF', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Gender</label>
                                {editing ? (
                                    <select value={profile.gender} onChange={e => handleChange('gender', e.target.value)} className="input-field">
                                        {['Male', 'Female', 'Other'].map(g => <option key={g}>{g}</option>)}
                                    </select>
                                ) : (
                                    <div style={{ padding: '10px 0', fontSize: 14, color: '#111827', fontWeight: 500 }}>{profile.gender}</div>
                                )}
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#9CA3AF', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Blood Group</label>
                                {editing ? (
                                    <select value={profile.bloodGroup} onChange={e => handleChange('bloodGroup', e.target.value)} className="input-field">
                                        {BLOOD_GROUPS.map(bg => <option key={bg}>{bg}</option>)}
                                    </select>
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0' }}>
                                        <Droplets size={15} color="#EF4444" />
                                        <span style={{ fontSize: 14, color: '#111827', fontWeight: 600, color: '#EF4444' }}>{profile.bloodGroup}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div style={{ marginTop: 20 }}>
                            <Field label="Home Address" value={profile.address} field="address" icon={<MapPin size={15} />} />
                        </div>
                    </Card>

                    <Card>
                        <h4 style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid #F3F4F6' }}>Medical Information</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                            <div>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#9CA3AF', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Known Allergies</label>
                                {editing ? (
                                    <input value={profile.allergies} onChange={e => handleChange('allergies', e.target.value)} className="input-field" placeholder="List allergies, separated by commas" />
                                ) : (
                                    <div style={{ padding: '10px 0', fontSize: 14 }}>{profile.allergies.split(', ').map((a, i) => <span key={i} className="badge badge-red" style={{ marginRight: 4 }}>{a}</span>)}</div>
                                )}
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#9CA3AF', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Chronic Conditions</label>
                                {editing ? (
                                    <input value={profile.chronicConditions} onChange={e => handleChange('chronicConditions', e.target.value)} className="input-field" placeholder="e.g. Diabetes, Hypertension" />
                                ) : (
                                    <div style={{ padding: '10px 0', fontSize: 14 }}>{profile.chronicConditions.split(', ').map((c, i) => <span key={i} className="badge badge-yellow" style={{ marginRight: 4 }}>{c}</span>)}</div>
                                )}
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
