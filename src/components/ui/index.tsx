'use client';

import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

// ─── StatCard ─────────────────────────────────────────────────────────────
interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    color?: string;
    gradient?: string;
    change?: number;
    changeLabel?: string;
    subtitle?: string;
}

export function StatCard({ title, value, icon, color = '#0066FF', gradient, change, changeLabel, subtitle }: StatCardProps) {
    const trend = change !== undefined ? (change > 0 ? 'up' : change < 0 ? 'down' : 'flat') : undefined;
    return (
        <div className="stat-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{title}</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: '#111827', letterSpacing: '-1px', lineHeight: 1 }}>{value}</div>
                    {subtitle && <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>{subtitle}</div>}
                </div>
                <div className="medical-icon" style={{ background: gradient || `${color}15`, flexShrink: 0 }}>
                    <span style={{ color }}>{icon}</span>
                </div>
            </div>
            {trend && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {trend === 'up' && <TrendingUp size={14} color="#22C55E" />}
                    {trend === 'down' && <TrendingDown size={14} color="#EF4444" />}
                    {trend === 'flat' && <Minus size={14} color="#9CA3AF" />}
                    <span style={{ fontSize: 12, fontWeight: 600, color: trend === 'up' ? '#22C55E' : trend === 'down' ? '#EF4444' : '#9CA3AF' }}>
                        {change !== undefined && `${Math.abs(change)}%`}
                    </span>
                    {changeLabel && <span style={{ fontSize: 12, color: '#9CA3AF' }}>{changeLabel}</span>}
                </div>
            )}
        </div>
    );
}

// ─── Badge ────────────────────────────────────────────────────────────────
interface BadgeProps {
    children: ReactNode;
    variant?: 'blue' | 'green' | 'red' | 'yellow' | 'gray' | 'cyan' | 'purple';
}

export function Badge({ children, variant = 'blue' }: BadgeProps) {
    return <span className={`badge badge-${variant}`}>{children}</span>;
}

// ─── Card ─────────────────────────────────────────────────────────────────
interface CardProps {
    children: ReactNode;
    className?: string;
    padding?: number;
    elevated?: boolean;
    style?: React.CSSProperties;
}

export function Card({ children, className = '', padding = 20, elevated = false, style }: CardProps) {
    return (
        <div className={elevated ? 'card-elevated' : 'card'} style={{ padding, ...style }}>
            {children}
        </div>
    );
}

// ─── Skeleton Loader ───────────────────────────────────────────────────────
export function SkeletonCard() {
    return (
        <div className="card" style={{ padding: 20 }}>
            <div className="skeleton" style={{ height: 12, width: '40%', marginBottom: 16 }} />
            <div className="skeleton" style={{ height: 28, width: '60%', marginBottom: 12 }} />
            <div className="skeleton" style={{ height: 12, width: '30%' }} />
        </div>
    );
}

// ─── Loading Spinner ────────────────────────────────────────────────────────
export function Loader({ size = 32, color = '#0066FF' }: { size?: number; color?: string }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
            <div style={{ position: 'relative', width: size, height: size }}>
                <div style={{
                    width: size, height: size, borderRadius: '50%',
                    border: `3px solid ${color}20`,
                    borderTop: `3px solid ${color}`,
                    animation: 'spin 0.8s linear infinite',
                }} />
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

// ─── Page Header ───────────────────────────────────────────────────────────
interface PageHeaderProps {
    title: string;
    subtitle?: string;
    action?: ReactNode;
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
    return (
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div>
                <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827', letterSpacing: '-0.4px' }}>{title}</h1>
                {subtitle && <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>{subtitle}</p>}
            </div>
            {action && <div>{action}</div>}
        </div>
    );
}

// ─── Empty State ───────────────────────────────────────────────────────────
interface EmptyStateProps {
    icon: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#EEF2F7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: '#9CA3AF' }}>
                {icon}
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#374151', marginBottom: 8 }}>{title}</h3>
            <p style={{ fontSize: 13, color: '#9CA3AF', maxWidth: 300, lineHeight: 1.6, marginBottom: action ? 20 : 0 }}>{description}</p>
            {action}
        </div>
    );
}
