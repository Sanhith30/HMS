'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatCard, Card, PageHeader } from '@/components/ui';
import {
    Users, Calendar, CreditCard, BedDouble, FlaskConical,
    TrendingUp, Activity, ArrowUp, Stethoscope
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const weeklyPatients = [
    { day: 'Mon', patients: 45 }, { day: 'Tue', patients: 62 }, { day: 'Wed', patients: 58 },
    { day: 'Thu', patients: 71 }, { day: 'Fri', patients: 89 }, { day: 'Sat', patients: 43 }, { day: 'Sun', patients: 28 },
];

const revenueData = [
    { month: 'Oct', revenue: 4.2 }, { month: 'Nov', revenue: 5.1 }, { month: 'Dec', revenue: 4.8 },
    { month: 'Jan', revenue: 6.3 }, { month: 'Feb', revenue: 5.9 }, { month: 'Mar', revenue: 7.1 },
];

const deptData = [
    { name: 'Cardiology', value: 28, color: '#EF4444' },
    { name: 'Neurology', value: 18, color: '#7C3AED' },
    { name: 'Orthopedics', value: 15, color: '#0066FF' },
    { name: 'Pediatrics', value: 12, color: '#22C55E' },
    { name: 'Others', value: 27, color: '#9CA3AF' },
];

const recentActivities = [
    { action: 'New patient registered', name: 'Priya Mehta', time: '2 min ago', type: 'patient' },
    { action: 'Appointment confirmed', name: 'Dr. Arun Kumar', time: '8 min ago', type: 'appointment' },
    { action: 'Lab report uploaded', name: 'LabTech: R. Sharma', time: '15 min ago', type: 'lab' },
    { action: 'Bill payment received', name: 'Patient: K. Naidu', time: '22 min ago', type: 'payment' },
    { action: 'New doctor profile created', name: 'Dr. Meera Pillai', time: '1 hr ago', type: 'admin' },
];

const actColor: Record<string, string> = { patient: '#0066FF', appointment: '#22C55E', lab: '#7C3AED', payment: '#F59E0B', admin: '#EF4444' };

export default function AdminDashboard() {
    return (
        <DashboardLayout>
            {/* Header Banner */}
            <div style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)', borderRadius: 20, padding: '28px 32px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 8px 32px rgba(124,58,237,0.25)' }}>
                <div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>Hospital Control Center</div>
                    <h1 style={{ fontSize: 26, fontWeight: 800, color: 'white', letterSpacing: '-0.5px', marginBottom: 6, marginTop: 4 }}>Admin Dashboard 🏥</h1>
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>All systems operational · Last synced: just now</p>
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 28, fontWeight: 900, color: 'white' }}>134</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>Today's Patients</div>
                    </div>
                    <div style={{ width: 1, background: 'rgba(255,255,255,0.2)' }} />
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 28, fontWeight: 900, color: 'white' }}>₹1.4L</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>Today's Revenue</div>
                    </div>
                </div>
            </div>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard title="Total Patients" value="2,549" icon={<Users size={22} />} color="#0066FF" change={12} changeLabel="this month" />
                <StatCard title="Active Doctors" value="87" icon={<Stethoscope size={22} />} color="#22C55E" />
                <StatCard title="Bed Occupancy" value="68%" icon={<BedDouble size={22} />} color="#F59E0B" subtitle="342 / 500 beds" />
                <StatCard title="Monthly Revenue" value="₹71L" icon={<CreditCard size={22} />} color="#7C3AED" change={13} changeLabel="vs last month" />
                <StatCard title="Lab Tests Today" value="89" icon={<FlaskConical size={22} />} color="#00B8D9" />
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 20, marginBottom: 20 }}>
                {/* Weekly Patients */}
                <Card>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 20 }}>Weekly Patient Volume</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={weeklyPatients} barSize={28}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: 12 }} />
                            <Bar dataKey="patients" fill="#0066FF" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                {/* Revenue Trend */}
                <Card>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 20 }}>Revenue (₹L)</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: 12 }} />
                            <Line type="monotone" dataKey="revenue" stroke="#22C55E" strokeWidth={2.5} dot={{ fill: '#22C55E', r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>

                {/* Department Distribution */}
                <Card>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 16 }}>Dept. Distribution</h3>
                    <ResponsiveContainer width="100%" height={140}>
                        <PieChart>
                            <Pie data={deptData} cx="50%" cy="50%" innerRadius={42} outerRadius={65} dataKey="value" paddingAngle={3}>
                                {deptData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: 10, border: 'none', fontSize: 12 }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 8 }}>
                        {deptData.map((d) => (
                            <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color }} />
                                    <span style={{ fontSize: 11, color: '#6B7280' }}>{d.name}</span>
                                </div>
                                <span style={{ fontSize: 11, fontWeight: 600, color: '#374151' }}>{d.value}%</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Activity Feed */}
            <Card>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 16 }}>Live Activity Feed</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {recentActivities.map((act, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, background: '#F8FAFC', border: '1px solid #F3F4F6' }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: actColor[act.type], flexShrink: 0 }} />
                            <div style={{ flex: 1, fontSize: 13, color: '#374151' }}><strong>{act.action}</strong> · {act.name}</div>
                            <div style={{ fontSize: 11, color: '#9CA3AF', flexShrink: 0 }}>{act.time}</div>
                        </div>
                    ))}
                </div>
            </Card>
        </DashboardLayout>
    );
}
