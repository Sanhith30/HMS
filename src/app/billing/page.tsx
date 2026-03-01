'use client';
import React from 'react';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, StatCard, Card } from '@/components/ui';
import { useState } from 'react';
import { CreditCard, Search, Download, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const bills = [
    { id: 'B001', patient: 'Ramesh Kumar', date: 'Feb 28, 2024', department: 'Cardiology', items: ['Consultation ₹800', 'ECG ₹500', 'Medicines ₹1,200'], total: 2500, status: 'paid', paymentMethod: 'UPI' },
    { id: 'B002', patient: 'Sunita Sharma', date: 'Feb 25, 2024', department: 'Neurology', items: ['Consultation ₹900', 'MRI ₹4,500'], total: 5400, status: 'unpaid', paymentMethod: null },
    { id: 'B003', patient: 'Alwin Peter', date: 'Feb 20, 2024', department: 'Cardiology', items: ['Consultation ₹800', 'Blood Test ₹600'], total: 1400, status: 'paid', paymentMethod: 'Card' },
    { id: 'B004', patient: 'Meghana Rao', date: 'Feb 18, 2024', department: 'Surgery', items: ['Operation ₹25,000', 'Room (3 days) ₹6,000', 'Medicines ₹3,200'], total: 34200, status: 'partial', paymentMethod: 'Cash' },
    { id: 'B005', patient: 'Kiran Naidu', date: 'Feb 14, 2024', department: 'General Medicine', items: ['Consultation ₹500', 'Medicines ₹800'], total: 1300, status: 'paid', paymentMethod: 'Online' },
];

const statusConfig: Record<string, { badge: string; icon: React.ReactNode }> = {
    paid: { badge: 'badge-green', icon: <CheckCircle size={14} color="#22C55E" /> },
    unpaid: { badge: 'badge-red', icon: <AlertCircle size={14} color="#EF4444" /> },
    partial: { badge: 'badge-yellow', icon: <Clock size={14} color="#F59E0B" /> },
};

export default function BillingPage() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [expandedBill, setExpandedBill] = useState<string | null>(null);

    const totalRevenue = bills.filter(b => b.status === 'paid').reduce((s, b) => s + b.total, 0);
    const pending = bills.filter(b => b.status === 'unpaid').reduce((s, b) => s + b.total, 0);

    const filtered = bills.filter(b =>
        (filter === 'all' || b.status === filter) &&
        b.patient.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            <PageHeader title="Billing & Payments" subtitle="Manage bills and track payments" action={
                <button className="btn btn-primary btn-sm"><CreditCard size={14} /> Generate Bill</button>
            } />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard title="Total Revenue" value={`₹${(totalRevenue / 1000).toFixed(1)}K`} icon={<CreditCard size={22} />} color="#22C55E" />
                <StatCard title="Pending Amount" value={`₹${(pending / 1000).toFixed(1)}K`} icon={<AlertCircle size={22} />} color="#EF4444" />
                <StatCard title="Bills This Month" value={String(bills.length)} icon={<CreditCard size={22} />} color="#0066FF" />
                <StatCard title="Paid Bills" value={String(bills.filter(b => b.status === 'paid').length)} icon={<CheckCircle size={22} />} color="#7C3AED" />
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                {['all', 'paid', 'unpaid', 'partial'].map(s => (
                    <button key={s} onClick={() => setFilter(s)} style={{ padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600, border: `1.5px solid ${filter === s ? '#0066FF' : '#E5E7EB'}`, background: filter === s ? '#EBF3FF' : 'white', color: filter === s ? '#0066FF' : '#6B7280', cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.15s' }}>{s}</button>
                ))}
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patient..." className="input-field" style={{ paddingLeft: 32, fontSize: 13, width: 220 }} />
                    </div>
                </div>
            </div>

            <Card padding={0} style={{ overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ background: '#F8FAFC' }}>
                            <tr>
                                {['Bill ID', 'Patient', 'Dept', 'Date', 'Amount', 'Status', 'Payment', 'Action'].map(h => (
                                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((bill) => (
                                <React.Fragment key={bill.id}>
                                    <tr style={{ cursor: 'pointer' }} onClick={() => setExpandedBill(expandedBill === bill.id ? null : bill.id)}>
                                        <td style={{ padding: '14px 16px', fontSize: 12, fontFamily: 'monospace', color: '#0066FF', fontWeight: 700, borderTop: '1px solid #F3F4F6' }}>#{bill.id}</td>
                                        <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 600, borderTop: '1px solid #F3F4F6' }}>{bill.patient}</td>
                                        <td style={{ padding: '14px 16px', borderTop: '1px solid #F3F4F6' }}><span className="badge badge-cyan">{bill.department}</span></td>
                                        <td style={{ padding: '14px 16px', fontSize: 12, color: '#6B7280', borderTop: '1px solid #F3F4F6' }}>{bill.date}</td>
                                        <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 800, color: '#111827', borderTop: '1px solid #F3F4F6' }}>₹{bill.total.toLocaleString()}</td>
                                        <td style={{ padding: '14px 16px', borderTop: '1px solid #F3F4F6' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                                {statusConfig[bill.status].icon}
                                                <span className={`badge ${statusConfig[bill.status].badge}`}>{bill.status}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '14px 16px', fontSize: 12, color: '#6B7280', borderTop: '1px solid #F3F4F6' }}>{bill.paymentMethod || '—'}</td>
                                        <td style={{ padding: '14px 16px', borderTop: '1px solid #F3F4F6' }}>
                                            <div style={{ display: 'flex', gap: 6 }}>
                                                {bill.status === 'unpaid' && <button className="btn btn-primary btn-sm" style={{ fontSize: 11 }}>Pay Now</button>}
                                                <button className="btn btn-ghost btn-sm" style={{ fontSize: 11 }}><Download size={11} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                    {expandedBill === bill.id && (
                                        <tr>
                                            <td colSpan={8} style={{ padding: '0 16px 14px 16px', background: '#F8FAFC' }}>
                                                <div style={{ padding: '12px', background: 'white', borderRadius: 10, border: '1px solid #E5E7EB' }}>
                                                    <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 8 }}>Bill Breakdown</div>
                                                    {bill.items.map((item, j) => (
                                                        <div key={j} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6B7280', marginBottom: 4 }}>
                                                            <span>{item.split('₹')[0]}</span><span style={{ fontWeight: 600 }}>₹{item.split('₹')[1]}</span>
                                                        </div>
                                                    ))}
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 800, borderTop: '1px solid #E5E7EB', paddingTop: 8, marginTop: 4 }}>
                                                        <span>Total</span><span style={{ color: '#0066FF' }}>₹{bill.total.toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </DashboardLayout>
    );
}
