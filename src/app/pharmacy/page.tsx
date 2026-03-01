'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, StatCard, Card } from '@/components/ui';
import { useState } from 'react';
import { Pill, Search, Plus, AlertTriangle, Package, Edit2, TrendingDown } from 'lucide-react';

const inventory = [
    { id: 'MED001', name: 'Amlodipine 5mg', category: 'Cardiac', stock: 450, unit: 'tablets', threshold: 100, price: 2.5, expiry: 'Dec 2025', supplier: 'MedCorp India' },
    { id: 'MED002', name: 'Metoprolol 25mg', category: 'Cardiac', stock: 320, unit: 'tablets', threshold: 80, price: 3.2, expiry: 'Mar 2026', supplier: 'Cipla Ltd' },
    { id: 'MED003', name: 'Atorvastatin 20mg', category: 'Lipid', stock: 28, unit: 'tablets', threshold: 100, price: 4.1, expiry: 'Jun 2025', supplier: 'Sun Pharma' },
    { id: 'MED004', name: 'Aspirin 75mg', category: 'Antiplatelet', stock: 890, unit: 'tablets', threshold: 200, price: 1.2, expiry: 'Jan 2026', supplier: 'MedCorp India' },
    { id: 'MED005', name: 'Sumatriptan 50mg', category: 'Neurology', stock: 45, unit: 'tablets', threshold: 60, price: 18.0, expiry: 'Sep 2025', supplier: 'Dr. Reddy Labs' },
    { id: 'MED006', name: 'Topiramate 25mg', category: 'Neurology', stock: 180, unit: 'tablets', threshold: 50, price: 12.5, expiry: 'Nov 2025', supplier: 'Cipla Ltd' },
    { id: 'MED007', name: 'Ibuprofen 400mg', category: 'NSAID', stock: 12, unit: 'tablets', threshold: 200, price: 2.0, expiry: 'Aug 2025', supplier: 'Sun Pharma' },
    { id: 'MED008', name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 650, unit: 'capsules', threshold: 100, price: 5.5, expiry: 'Feb 2026', supplier: 'Abbott India' },
];

export default function PharmacyPage() {
    const [search, setSearch] = useState('');
    const [showAdd, setShowAdd] = useState(false);

    const filtered = inventory.filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase())
    );

    const lowStock = inventory.filter(m => m.stock <= m.threshold).length;

    return (
        <DashboardLayout>
            <PageHeader title="Pharmacy Inventory" subtitle="Manage medicine stock and inventory" action={
                <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search medicine..." className="input-field" style={{ paddingLeft: 32, fontSize: 13, width: 200 }} />
                    </div>
                    <button onClick={() => setShowAdd(!showAdd)} className="btn btn-primary btn-sm"><Plus size={14} /> Add Medicine</button>
                </div>
            } />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard title="Total Medicines" value={String(inventory.length)} icon={<Package size={22} />} color="#0066FF" />
                <StatCard title="Low Stock Alert" value={String(lowStock)} icon={<AlertTriangle size={22} />} color="#EF4444" />
                <StatCard title="Categories" value="8" icon={<Pill size={22} />} color="#7C3AED" />
                <StatCard title="Inventory Value" value="₹48K" icon={<Package size={22} />} color="#22C55E" />
            </div>

            {lowStock > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 12, padding: '12px 16px', marginBottom: 20 }}>
                    <AlertTriangle size={16} color="#EF4444" />
                    <span style={{ fontSize: 13, color: '#DC2626', fontWeight: 600 }}>{lowStock} medicines are below minimum stock levels. Immediate reorder required.</span>
                </div>
            )}

            {showAdd && (
                <Card style={{ marginBottom: 20 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Add Medicine</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                        {[
                            { label: 'Medicine Name', ph: 'e.g. Amlodipine 5mg' },
                            { label: 'Category', ph: 'e.g. Cardiac' },
                            { label: 'Initial Stock', ph: 'Number of units' },
                            { label: 'Unit', ph: 'tablets / capsules' },
                            { label: 'Min Threshold', ph: 'Reorder level' },
                            { label: 'Price per Unit (₹)', ph: '0.00' },
                        ].map(f => (
                            <div key={f.label}><label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>{f.label}</label><input className="input-field" placeholder={f.ph} /></div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                        <button className="btn btn-primary btn-sm">Add to Inventory</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
                    </div>
                </Card>
            )}

            <div className="table-container" style={{ background: 'white' }}>
                <table>
                    <thead><tr><th>Medicine</th><th>Category</th><th>Stock</th><th>Status</th><th>Price</th><th>Expiry</th><th>Supplier</th><th>Action</th></tr></thead>
                    <tbody>
                        {filtered.map(med => {
                            const low = med.stock <= med.threshold;
                            return (
                                <tr key={med.id}>
                                    <td>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{med.name}</div>
                                        <div style={{ fontSize: 10, color: '#9CA3AF' }}>{med.id}</div>
                                    </td>
                                    <td><span className="badge badge-cyan">{med.category}</span></td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <span style={{ fontSize: 14, fontWeight: 700, color: low ? '#EF4444' : '#111827' }}>{med.stock}</span>
                                            <span style={{ fontSize: 11, color: '#9CA3AF' }}>{med.unit}</span>
                                            {low && <TrendingDown size={13} color="#EF4444" />}
                                        </div>
                                        <div style={{ height: 4, background: '#F3F4F6', borderRadius: 2, marginTop: 4, width: 60 }}>
                                            <div style={{ height: '100%', borderRadius: 2, background: low ? '#EF4444' : '#22C55E', width: `${Math.min((med.stock / (med.threshold * 3)) * 100, 100)}%` }} />
                                        </div>
                                    </td>
                                    <td><span className={`badge ${low ? 'badge-red' : 'badge-green'}`}>{low ? 'Low Stock' : 'In Stock'}</span></td>
                                    <td style={{ fontSize: 13, fontWeight: 600 }}>₹{med.price}</td>
                                    <td style={{ fontSize: 12, color: '#6B7280' }}>{med.expiry}</td>
                                    <td style={{ fontSize: 12, color: '#6B7280' }}>{med.supplier}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 6 }}>
                                            <button className="btn btn-ghost btn-sm" style={{ fontSize: 11 }}><Edit2 size={11} /></button>
                                            {low && <button className="btn btn-danger btn-sm" style={{ fontSize: 11 }}>Reorder</button>}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
