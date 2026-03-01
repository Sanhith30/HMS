'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { BLOOD_GROUPS } from '@/lib/utils';
import { Activity, Eye, EyeOff, AlertCircle, CheckCircle, User, Mail, Lock, Phone } from 'lucide-react';

export default function RegisterPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', gender: 'male', bloodGroup: 'O+', dob: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const { register } = useAuth();
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return; }
        if (form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
        setLoading(true);
        try {
            await register(form.email, form.password, form.name, 'patient');
            setSuccess(true);
            setTimeout(() => router.push('/patient/dashboard'), 1500);
        } catch (err: any) {
            setError(err.message?.includes('email-already-in-use') ? 'Email already registered. Please sign in.' : 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', fontFamily: 'Inter, sans-serif' }}>
            {/* Left branding */}
            <div style={{ background: 'linear-gradient(160deg, #0a1628 0%, #0d2250 50%, #0b3d8a 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,102,255,0.12) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 60 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Activity size={20} color="white" strokeWidth={2.5} />
                        </div>
                        <div>
                            <div style={{ fontSize: 16, fontWeight: 800, color: '#60a5fa' }}>SAVEETHA</div>
                            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Medical Hospital</div>
                        </div>
                    </Link>
                    <h1 style={{ fontSize: 38, fontWeight: 900, color: 'white', letterSpacing: '-0.8px', lineHeight: 1.15, marginBottom: 20 }}>
                        Join Saveetha's<br />
                        <span style={{ background: 'linear-gradient(135deg, #60a5fa, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Digital Health Platform</span>
                    </h1>
                    <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 380 }}>
                        Register once and get access to your personalized patient portal — book appointments, view records, and track your health journey.
                    </p>
                    <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        {[
                            { val: 'NABH', desc: 'Accredited' },
                            { val: 'ISO', desc: '9001:2015' },
                            { val: '24/7', desc: 'Support' },
                            { val: '100%', desc: 'Secure' },
                        ].map((b, i) => (
                            <div key={i} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '14px 16px' }}>
                                <div style={{ fontSize: 18, fontWeight: 800, color: '#60a5fa' }}>{b.val}</div>
                                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{b.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right — Form */}
            <div style={{ background: '#F7FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 40px', overflowY: 'auto' }}>
                <div style={{ width: '100%', maxWidth: 440 }}>
                    <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', letterSpacing: '-0.5px', marginBottom: 6 }}>Create patient account</h2>
                    <p style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 28 }}>All fields are required for complete registration</p>

                    {error && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, padding: '12px 14px', marginBottom: 20 }}>
                            <AlertCircle size={16} color="#EF4444" />
                            <span style={{ fontSize: 13, color: '#DC2626' }}>{error}</span>
                        </div>
                    )}

                    {success && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 10, padding: '12px 14px', marginBottom: 20 }}>
                            <CheckCircle size={16} color="#22C55E" />
                            <span style={{ fontSize: 13, color: '#16A34A' }}>Account created! Redirecting to your dashboard...</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User size={15} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                                <input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Dr. / Mr. / Ms. Full Name" required className="input-field" style={{ paddingLeft: 38 }} />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={15} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required className="input-field" style={{ paddingLeft: 38 }} />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Phone Number</label>
                            <div style={{ position: 'relative' }}>
                                <Phone size={15} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                                <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required className="input-field" style={{ paddingLeft: 38 }} />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Date of Birth</label>
                                <input name="dob" type="date" value={form.dob} onChange={handleChange} required className="input-field" />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Blood Group</label>
                                <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} className="input-field">
                                    {BLOOD_GROUPS.map(bg => <option key={bg}>{bg}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Gender</label>
                            <div style={{ display: 'flex', gap: 8 }}>
                                {['male', 'female', 'other'].map(g => (
                                    <button key={g} type="button" onClick={() => setForm(prev => ({ ...prev, gender: g }))} style={{ flex: 1, padding: '9px', borderRadius: 8, border: `1.5px solid ${form.gender === g ? '#0066FF' : '#E5E7EB'}`, background: form.gender === g ? '#EBF3FF' : 'white', color: form.gender === g ? '#0066FF' : '#6B7280', fontSize: 13, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.15s' }}>
                                        {g}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={15} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                                <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder="Min 8 characters" required className="input-field" style={{ paddingLeft: 38, paddingRight: 40 }} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}>
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Confirm Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={15} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                                <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" required className="input-field" style={{ paddingLeft: 38 }} />
                            </div>
                        </div>

                        <button type="submit" disabled={loading || success} className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 4 }}>
                            {loading ? 'Creating account...' : 'Create Patient Account'}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', fontSize: 13, color: '#9CA3AF', marginTop: 20 }}>
                        Already have an account?{' '}
                        <Link href="/login" style={{ color: '#0066FF', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
