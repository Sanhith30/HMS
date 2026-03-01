'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { PageHeader, StatCard, Card } from '@/components/ui';
import { useState } from 'react';
import { MessageSquare, Star, ThumbsUp, TrendingUp, Send, User } from 'lucide-react';

const feedbacks = [
    { id: 'F001', patient: 'Ramesh Kumar', doctor: 'Dr. Arun Kumar', dept: 'Cardiology', rating: 5, comment: 'Excellent consultation! The doctor was very thorough and explained everything clearly. The digital booking system made everything very convenient.', date: 'Feb 28, 2024', category: 'Doctor' },
    { id: 'F002', patient: 'Sunita Sharma', doctor: 'Dr. Priya Singh', dept: 'Neurology', rating: 4, comment: 'Very good experience. The staff was helpful and the facilities are world-class. Minor wait time but overall excellent.', date: 'Feb 25, 2024', category: 'Service' },
    { id: 'F003', patient: 'Alwin Peter', doctor: 'Dr. Ravi Shankar', dept: 'Orthopedics', rating: 5, comment: "Best orthopedic consultation I've had. Dr. Shankar's expertise is unmatched. Highly recommend Saveetha Medical Hospital.", date: 'Feb 20, 2024', category: 'Doctor' },
    { id: 'F004', patient: 'Meghana Rao', doctor: 'Admin', dept: 'General', rating: 3, comment: 'The billing process needs improvement. Took too long to generate the bill. Hospital infrastructure is great though.', date: 'Feb 18, 2024', category: 'Billing' },
    { id: 'F005', patient: 'Kiran Naidu', doctor: 'Dr. Arun Kumar', dept: 'Cardiology', rating: 5, comment: 'The online appointment system saved so much time. Dr. Kumar is a phenomenal doctor. Will definitely continue here.', date: 'Feb 14, 2024', category: 'Digital' },
];

const avgRating = (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1);

export default function FeedbackPage() {
    const [myFeedback, setMyFeedback] = useState({ rating: 0, comment: '', category: 'Doctor' });
    const [hoverRating, setHoverRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!myFeedback.rating) return;
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <DashboardLayout>
            <PageHeader title="Feedback & Reviews" subtitle="Patient satisfaction and service ratings" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard title="Average Rating" value={`${avgRating}★`} icon={<Star size={22} />} color="#F59E0B" />
                <StatCard title="Total Reviews" value={String(feedbacks.length)} icon={<MessageSquare size={22} />} color="#0066FF" />
                <StatCard title="5-Star Reviews" value={String(feedbacks.filter(f => f.rating === 5).length)} icon={<ThumbsUp size={22} />} color="#22C55E" />
                <StatCard title="Satisfaction" value="94%" icon={<TrendingUp size={22} />} color="#7C3AED" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
                {/* Review Feed */}
                <div>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 16 }}>Recent Feedback</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {feedbacks.map((fb) => (
                            <Card key={fb.id}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, #0066FF, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}>{fb.patient[0]}</div>
                                        <div>
                                            <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{fb.patient}</div>
                                            <div style={{ fontSize: 11, color: '#9CA3AF' }}>About {fb.doctor} · {fb.dept}</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                                        <div style={{ display: 'flex', gap: 2 }}>
                                            {Array(5).fill(0).map((_, j) => (
                                                <Star key={j} size={14} color={j < fb.rating ? '#F59E0B' : '#E5E7EB'} fill={j < fb.rating ? '#F59E0B' : 'none'} />
                                            ))}
                                        </div>
                                        <span className={`badge ${fb.category === 'Doctor' ? 'badge-blue' : fb.category === 'Billing' ? 'badge-red' : 'badge-green'}`} style={{ fontSize: 10 }}>{fb.category}</span>
                                    </div>
                                </div>
                                <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7, margin: '8px 0 8px' }}>"{fb.comment}"</p>
                                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{fb.date}</div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Submit Feedback */}
                <div>
                    <Card>
                        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 20 }}>Submit Your Feedback</h3>
                        {submitted ? (
                            <div style={{ textAlign: 'center', padding: '30px 0' }}>
                                <div style={{ fontSize: 48, marginBottom: 12 }}>🙏</div>
                                <div style={{ fontSize: 16, fontWeight: 700, color: '#22C55E', marginBottom: 6 }}>Thank you!</div>
                                <div style={{ fontSize: 13, color: '#9CA3AF' }}>Your feedback helps us improve.</div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>Rating</label>
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        {Array(5).fill(0).map((_, j) => (
                                            <button key={j} type="button" onMouseEnter={() => setHoverRating(j + 1)} onMouseLeave={() => setHoverRating(0)} onClick={() => setMyFeedback(p => ({ ...p, rating: j + 1 }))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                                                <Star size={28} color={(hoverRating || myFeedback.rating) > j ? '#F59E0B' : '#E5E7EB'} fill={(hoverRating || myFeedback.rating) > j ? '#F59E0B' : 'none'} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Category</label>
                                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                        {['Doctor', 'Service', 'Billing', 'Digital', 'Facility'].map(cat => (
                                            <button key={cat} type="button" onClick={() => setMyFeedback(p => ({ ...p, category: cat }))} style={{ padding: '6px 12px', borderRadius: 8, border: `1.5px solid ${myFeedback.category === cat ? '#0066FF' : '#E5E7EB'}`, background: myFeedback.category === cat ? '#EBF3FF' : 'white', color: myFeedback.category === cat ? '#0066FF' : '#6B7280', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>{cat}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Your Comments</label>
                                    <textarea value={myFeedback.comment} onChange={e => setMyFeedback(p => ({ ...p, comment: e.target.value }))} placeholder="Share your experience at Saveetha Medical Hospital..." className="input-field" style={{ minHeight: 100, resize: 'vertical', paddingTop: 10 }} />
                                </div>
                                <button type="submit" disabled={!myFeedback.rating} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: 8 }}>
                                    <Send size={14} /> Submit Feedback
                                </button>
                            </form>
                        )}
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
