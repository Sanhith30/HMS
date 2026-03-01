'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, Card } from '@/components/ui';
import { useState } from 'react';
import { BedDouble, Plus, User } from 'lucide-react';

type BedStatus = 'available' | 'occupied' | 'reserved' | 'maintenance';

const wards = [
    {
        name: 'General Ward A', floor: 'Ground', beds: 20, available: 8,
        bedList: Array.from({ length: 20 }, (_, i) => ({ id: `GA-${i + 1}`, patient: i < 12 ? `Patient ${i + 1}` : null, status: (i < 12 ? 'occupied' : i === 14 ? 'maintenance' : i === 15 ? 'reserved' : 'available') as BedStatus })),
    },
    {
        name: 'ICU', floor: '2nd Floor', beds: 10, available: 3,
        bedList: Array.from({ length: 10 }, (_, i) => ({ id: `ICU-${i + 1}`, patient: i < 7 ? `Critical Patient ${i + 1}` : null, status: (i < 7 ? 'occupied' : 'available') as BedStatus })),
    },
    {
        name: "Women's Ward", floor: '1st Floor', beds: 15, available: 5,
        bedList: Array.from({ length: 15 }, (_, i) => ({ id: `WW-${i + 1}`, patient: i < 10 ? `Patient F${i + 1}` : null, status: (i < 10 ? 'occupied' : 'available') as BedStatus })),
    },
];

const bedColors: Record<BedStatus, { bg: string; border: string; dot: string }> = {
    available: { bg: '#F0FDF4', border: '#BBF7D0', dot: '#22C55E' },
    occupied: { bg: '#FEE2E2', border: '#FECACA', dot: '#EF4444' },
    reserved: { bg: '#FEF9C3', border: '#FDE68A', dot: '#F59E0B' },
    maintenance: { bg: '#F3F4F6', border: '#D1D5DB', dot: '#9CA3AF' },
};

export default function RoomsWardsPage() {
    const [selectedWard, setSelectedWard] = useState(0);
    const ward = wards[selectedWard];
    const occupancy = Math.round(((ward.beds - ward.available) / ward.beds) * 100);

    return (
        <DashboardLayout>
            <PageHeader title="Rooms & Wards" subtitle="Bed allocation and ward management" action={
                <button className="btn btn-primary btn-sm"><Plus size={14} /> Allocate Bed</button>
            } />

            {/* Ward Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
                {wards.map((w, i) => (
                    <div key={i} onClick={() => setSelectedWard(i)} style={{ background: 'white', borderRadius: 14, padding: '18px', border: `2px solid ${selectedWard === i ? '#0066FF' : '#E5E7EB'}`, cursor: 'pointer', transition: 'all 0.15s', boxShadow: selectedWard === i ? '0 0 0 3px rgba(0,102,255,0.1)' : 'none' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                            <div>
                                <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{w.name}</div>
                                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{w.floor}</div>
                            </div>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <BedDouble size={20} color="#0066FF" />
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                            <div style={{ background: '#F0FDF4', borderRadius: 8, padding: '8px', textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#22C55E' }}>{w.available}</div>
                                <div style={{ fontSize: 10, color: '#9CA3AF' }}>Available</div>
                            </div>
                            <div style={{ background: '#FEF2F2', borderRadius: 8, padding: '8px', textAlign: 'center' }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: '#EF4444' }}>{w.beds - w.available}</div>
                                <div style={{ fontSize: 10, color: '#9CA3AF' }}>Occupied</div>
                            </div>
                        </div>
                        <div style={{ marginTop: 12 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                <span style={{ fontSize: 11, color: '#9CA3AF' }}>Occupancy</span>
                                <span style={{ fontSize: 11, fontWeight: 700, color: '#111827' }}>{Math.round(((w.beds - w.available) / w.beds) * 100)}%</span>
                            </div>
                            <div style={{ height: 6, background: '#F3F4F6', borderRadius: 3 }}>
                                <div style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg, #22C55E, #0066FF)', width: `${Math.round(((w.beds - w.available) / w.beds) * 100)}%`, transition: 'width 0.5s ease' }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                {Object.entries(bedColors).map(([status, colors]) => (
                    <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: colors.dot }} />
                        <span style={{ fontSize: 12, color: '#6B7280', textTransform: 'capitalize' }}>{status}</span>
                    </div>
                ))}
            </div>

            {/* Bed Grid */}
            <Card>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 20 }}>{ward.name} — Bed Layout</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
                    {ward.bedList.map((bed) => {
                        const c = bedColors[bed.status];
                        return (
                            <div key={bed.id} style={{ background: c.bg, border: `1.5px solid ${c.border}`, borderRadius: 12, padding: '12px', display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer', transition: 'transform 0.15s' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: 12, fontWeight: 700, color: '#374151' }}>{bed.id}</span>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: c.dot }} />
                                </div>
                                <BedDouble size={18} color={c.dot} style={{ margin: '2px 0' }} />
                                {bed.patient ? (
                                    <div style={{ fontSize: 10, color: '#6B7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{bed.patient}</div>
                                ) : (
                                    <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'capitalize' }}>{bed.status}</div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </Card>
        </DashboardLayout>
    );
}
