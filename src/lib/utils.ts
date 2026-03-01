import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
}

export function getRoleDashboard(role: string): string {
    const map: Record<string, string> = {
        patient: '/patient/dashboard',
        doctor: '/doctor/dashboard',
        admin: '/admin/dashboard',
        nurse: '/nurse/dashboard',
        receptionist: '/receptionist/dashboard',
    };
    return map[role] || '/';
}

export function getStatusColor(status: string): string {
    const map: Record<string, string> = {
        active: 'text-green-600 bg-green-50',
        pending: 'text-yellow-600 bg-yellow-50',
        completed: 'text-blue-600 bg-blue-50',
        cancelled: 'text-red-600 bg-red-50',
        paid: 'text-green-600 bg-green-50',
        unpaid: 'text-red-600 bg-red-50',
        scheduled: 'text-blue-600 bg-blue-50',
        confirmed: 'text-emerald-600 bg-emerald-50',
    };
    return map[status?.toLowerCase()] || 'text-gray-600 bg-gray-50';
}

export const DEPARTMENTS = [
    'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics',
    'Gynecology', 'Oncology', 'Emergency', 'Radiology',
    'Dermatology', 'Ophthalmology', 'ENT', 'Urology',
    'Psychiatry', 'General Medicine', 'Surgery',
];

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
