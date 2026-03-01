'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Activity, Eye, EyeOff, AlertCircle, User, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Credential Map ───────────────────────────────────────────────────────────
const CREDENTIALS: Record<string, { password: string; role: 'admin' | 'doctor' | 'patient'; name: string; doctorEmail?: string }> = {
    'admin@saveetha.com': { password: 'saveetha', role: 'admin', name: 'Admin' },
    'arun@saveetha.com': { password: 'arun', role: 'doctor', name: 'Dr. Arun Kumar', doctorEmail: 'arun@saveetha.com' },
    'priya@saveetha.com': { password: 'priya', role: 'doctor', name: 'Dr. Priya Singh', doctorEmail: 'priya@saveetha.com' },
    'ravi@saveetha.com': { password: 'ravi', role: 'doctor', name: 'Dr. Ravi Shankar', doctorEmail: 'ravi@saveetha.com' },
    'meena@saveetha.com': { password: 'meena', role: 'doctor', name: 'Dr. Meena Patel', doctorEmail: 'meena@saveetha.com' },
    'suresh@saveetha.com': { password: 'suresh', role: 'doctor', name: 'Dr. Suresh Kumar', doctorEmail: 'suresh@saveetha.com' },
    'lakshmi@saveetha.com': { password: 'lakshmi', role: 'doctor', name: 'Dr. Lakshmi R', doctorEmail: 'lakshmi@saveetha.com' },
    'karthik@saveetha.com': { password: 'karthik', role: 'doctor', name: 'Dr. Karthik M', doctorEmail: 'karthik@saveetha.com' },
    'patient@saveetha.com': { password: 'patient', role: 'patient', name: 'Demo Patient' },
};

const QUICK_DEMO = [
    { label: 'Patient', email: 'patient@saveetha.com', color: '#0066FF', icon: '👤' },
    { label: 'Doctor', email: 'arun@saveetha.com', color: '#10B981', icon: '👨‍⚕️' },
    { label: 'Admin', email: 'admin@saveetha.com', color: '#8B5CF6', icon: '🛡️' },
];

const DASHBOARDS: Record<string, string> = {
    admin: '/admin/dashboard',
    doctor: '/doctor/dashboard',
    patient: '/patient/dashboard',
};

// 3D Glass Orb Component for wow factor
function FloatingOrb({ delay, duration, x, y, size, color1, color2 }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{
                opacity: 0.6,
                scale: 1,
                y: [0, -30, 0],
                rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
                y: { duration: duration, repeat: Infinity, ease: "easeInOut", delay },
                rotate: { duration: duration * 1.5, repeat: Infinity, ease: "linear" },
                opacity: { duration: 1 },
                scale: { duration: 1, type: "spring" }
            }}
            style={{
                position: 'absolute',
                top: y, left: x,
                width: size, height: size,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${color1}, ${color2})`,
                boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.5), inset 10px 10px 20px rgba(255,255,255,0.8), 0 20px 40px rgba(0,0,0,0.3)`,
                backdropFilter: 'blur(10px)',
                zIndex: 1
            }}
        />
    );
}

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [focusedInput, setFocusedInput] = useState<'email' | 'password' | null>(null);
    const router = useRouter();

    const doLogin = (em: string, pw: string) => {
        setLoading(true);
        setError('');
        const cred = CREDENTIALS[em.trim().toLowerCase()];
        if (!cred || cred.password !== pw) {
            setTimeout(() => { setError('Invalid email or password. Please try again.'); setLoading(false); }, 800);
            return;
        }
        setTimeout(() => {
            localStorage.setItem('demoRole', cred.role);
            localStorage.setItem('demoEmail', em.trim().toLowerCase());
            localStorage.setItem('demoName', cred.name);
            if (cred.doctorEmail) localStorage.setItem('doctorEmail', cred.doctorEmail);
            router.push(DASHBOARDS[cred.role]);
        }, 600); // add a slight delay for animation
    };

    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); doLogin(email, password); };
    const handleQuick = (demo: typeof QUICK_DEMO[0]) => {
        const cred = CREDENTIALS[demo.email];
        setEmail(demo.email);
        setPassword(cred?.password ?? '');
        doLogin(demo.email, cred?.password ?? '');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', fontFamily: 'Inter, sans-serif', background: '#030816', overflow: 'hidden' }}>

            {/* Left — Cinematic Branding Area */}
            <motion.div
                initial={{ x: '-10%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    flex: 1,
                    position: 'relative',
                    background: 'linear-gradient(145deg, #06112a 0%, #030816 100%)',
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '5vw',
                    borderRight: '1px solid rgba(255,255,255,0.05)'
                }}
            >
                {/* Advanced 3D Background Elements */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,102,255,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.5 }} />
                <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '20%', left: '10%', width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 70%)', filter: 'blur(80px)', zIndex: 0 }} />
                <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', bottom: '10%', right: '-10%', width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)', filter: 'blur(80px)', zIndex: 0 }} />

                {/* 3D Floating Orbs */}
                <FloatingOrb delay={0} duration={6} x="70%" y="20%" size={120} color1="rgba(0,102,255,0.8)" color2="rgba(0,255,255,0.2)" />
                <FloatingOrb delay={2} duration={8} x="10%" y="60%" size={180} color1="rgba(16,185,129,0.6)" color2="rgba(0,102,255,0.2)" />
                <FloatingOrb delay={1} duration={5} x="60%" y="70%" size={80} color1="rgba(139,92,246,0.8)" color2="rgba(255,0,128,0.2)" />

                {/* Content */}
                <div style={{ position: 'relative', zIndex: 10, maxWidth: 500 }}>
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
                        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', marginBottom: '8vh' }}>
                            <div style={{ width: 44, height: 44, borderRadius: 14, background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,102,255,0.4), inset 0 2px 4px rgba(255,255,255,0.3)' }}>
                                <Activity size={22} color="white" strokeWidth={2.5} />
                            </div>
                            <div>
                                <div style={{ fontSize: 18, fontWeight: 900, color: 'white', letterSpacing: '-0.5px' }}>SAVEETHA</div>
                                <div style={{ fontSize: 10, color: '#00B8D9', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700 }}>Medical Center</div>
                            </div>
                        </Link>
                    </motion.div>

                    <motion.h1
                        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
                        style={{ fontSize: '3.5vw', fontWeight: 900, color: 'white', letterSpacing: '-2px', lineHeight: 1.1, marginBottom: 24 }}
                    >
                        Intelligence meets<br />
                        <span style={{
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                            filter: 'drop-shadow(0 0 20px rgba(96,165,250,0.3))'
                        }}>Compassion.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
                        style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 48, fontWeight: 400 }}
                    >
                        Experience our next-generation Hospital Management System. Secured by end-to-end encryption, powered by intelligent clinical workflows.
                    </motion.p>

                    {/* 3D Glass Detail Card */}
                    <motion.div
                        initial={{ y: 20, opacity: 0, rotateX: 20 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} transition={{ delay: 0.7, duration: 0.8, type: "spring" }}
                        whileHover={{ y: -5, scale: 1.02, rotateY: -5 }}
                        style={{
                            padding: '24px',
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: 20,
                            border: '1px solid rgba(255,255,255,0.08)',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(12px)',
                            transformStyle: 'preserve-3d',
                            perspective: 1000
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                            <ShieldCheck size={20} color="#10B981" />
                            <div style={{ fontSize: 13, color: 'white', fontWeight: 700, letterSpacing: '0.1em' }}>DEMO CREDENTIALS</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {[
                                ['Admin', 'admin@saveetha.com', 'saveetha'],
                                ['Doctor', 'arun@saveetha.com', 'arun'],
                                ['Patient', 'patient@saveetha.com', 'patient'],
                            ].map(([role, em, pw], i) => (
                                <div key={role} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255,255,255,0.7)', background: 'rgba(0,0,0,0.2)', padding: '10px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.03)' }}>
                                    <span style={{ color: '#00B8D9', width: 60, fontWeight: 700 }}>{role}</span>
                                    <span style={{ fontFamily: 'monospace' }}>{em}</span>
                                    <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>/ {pw}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Right — Login Form Area */}
            <motion.div
                initial={{ x: '10%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                style={{
                    flex: '0 0 500px',
                    background: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '40px',
                    position: 'relative',
                    zIndex: 20,
                    boxShadow: '-20px 0 60px rgba(0,0,0,0.3)'
                }}
            >
                <div style={{ width: '100%', maxWidth: 360 }}>
                    <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                        <h2 style={{ fontSize: 32, fontWeight: 900, color: '#0f172a', letterSpacing: '-1px', marginBottom: 8 }}>Welcome back</h2>
                        <p style={{ fontSize: 15, color: '#64748b', marginBottom: 36, fontWeight: 500 }}>Enter your details to access the portal.</p>
                    </motion.div>

                    {/* Quick Demo Buttons (Interactive Segmented Control style) */}
                    <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ marginBottom: 32 }}>
                        <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: 12, padding: 6, gap: 4 }}>
                            {QUICK_DEMO.map((demo) => (
                                <motion.button
                                    key={demo.label}
                                    onClick={() => handleQuick(demo)}
                                    whileHover={{ scale: 1.02, backgroundColor: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                                    whileTap={{ scale: 0.98 }}
                                    style={{
                                        flex: 1, padding: '10px 4px', borderRadius: 8, border: 'none', background: 'transparent',
                                        color: '#475569', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'color 0.2s',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                                    }}
                                >
                                    <span>{demo.icon}</span> {demo.label}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32, opacity: 0.5 }}>
                        <div style={{ flex: 1, height: 1, background: '#cbd5e1' }} />
                        <span style={{ fontSize: 11, color: '#64748b', fontWeight: 700, letterSpacing: '0.1em' }}>OR CONTINUE WITH EMAIL</span>
                        <div style={{ flex: 1, height: 1, background: '#cbd5e1' }} />
                    </div>

                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 12, padding: '14px 16px', marginBottom: 24 }}
                            >
                                <AlertCircle size={18} color="#EF4444" />
                                <span style={{ fontSize: 13, color: '#DC2626', fontWeight: 600 }}>{error}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} color={focusedInput === 'email' ? '#0066FF' : '#94a3b8'} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', transition: 'color 0.2s' }} />
                                <input
                                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                                    onFocus={() => setFocusedInput('email')} onBlur={() => setFocusedInput(null)}
                                    placeholder="doctor@saveetha.com" required
                                    style={{
                                        width: '100%', padding: '16px 16px 16px 48px', borderRadius: 12,
                                        border: `2px solid ${focusedInput === 'email' ? '#0066FF' : '#e2e8f0'}`,
                                        background: focusedInput === 'email' ? 'white' : '#f8fafc',
                                        fontSize: 14, fontWeight: 500, color: '#0f172a', outline: 'none', transition: 'all 0.2s',
                                        boxShadow: focusedInput === 'email' ? '0 0 0 4px rgba(0,102,255,0.1)' : 'none'
                                    }}
                                />
                            </div>
                        </motion.div>

                        <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} color={focusedInput === 'password' ? '#0066FF' : '#94a3b8'} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', transition: 'color 0.2s' }} />
                                <input
                                    type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                                    onFocus={() => setFocusedInput('password')} onBlur={() => setFocusedInput(null)}
                                    placeholder="••••••••" required
                                    style={{
                                        width: '100%', padding: '16px 48px 16px 48px', borderRadius: 12,
                                        border: `2px solid ${focusedInput === 'password' ? '#0066FF' : '#e2e8f0'}`,
                                        background: focusedInput === 'password' ? 'white' : '#f8fafc',
                                        fontSize: 14, fontWeight: 500, color: '#0f172a', outline: 'none', transition: 'all 0.2s',
                                        boxShadow: focusedInput === 'password' ? '0 0 0 4px rgba(0,102,255,0.1)' : 'none'
                                    }}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </motion.div>

                        <motion.button
                            type="submit" disabled={loading}
                            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}
                            whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(0,102,255,0.3)' }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                width: '100%', marginTop: 12, padding: '16px', borderRadius: 12, border: 'none',
                                background: 'linear-gradient(135deg, #0066FF, #0052cc)', color: 'white',
                                fontSize: 15, fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                opacity: loading ? 0.7 : 1, transition: 'all 0.2s'
                            }}
                        >
                            {loading ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} />
                            ) : (
                                <>Sign into Portal <ArrowRight size={18} /></>
                            )}
                        </motion.button>
                    </form>

                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} style={{ textAlign: 'center', fontSize: 14, color: '#64748b', marginTop: 32 }}>
                        New to Saveetha?{' '}
                        <Link href="/register" style={{ color: '#0066FF', fontWeight: 800, textDecoration: 'none' }}>Register here</Link>
                    </motion.p>
                </div>
            </motion.div>
        </div>
    );
}
