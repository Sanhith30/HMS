/**
 * Shared in-browser data store (localStorage) for the HMS demo.
 * All portals (patient / admin / doctor) read/write the same keys.
 */

export interface Appointment {
    id: string;
    patientId: string;
    patientName: string;
    patientEmail: string;
    doctorId: string | null;          // null until admin assigns
    doctorName: string | null;
    department: string;
    date: string;                     // ISO date string
    time: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected' | 'completed';
    createdAt: string;
    fee: number;
}

const KEY = 'hms_appointments';

function isBrowser() {
    return typeof window !== 'undefined';
}

export function getAppointments(): Appointment[] {
    if (!isBrowser()) return [];
    try {
        return JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {
        return [];
    }
}

export function saveAppointment(appt: Appointment): void {
    if (!isBrowser()) return;
    const all = getAppointments();
    const idx = all.findIndex(a => a.id === appt.id);
    if (idx >= 0) all[idx] = appt;
    else all.push(appt);
    localStorage.setItem(KEY, JSON.stringify(all));
}

export function getAppointmentsByPatient(patientEmail: string): Appointment[] {
    return getAppointments().filter(a => a.patientEmail === patientEmail);
}

export function getAppointmentsByDoctor(doctorEmail: string): Appointment[] {
    // Match by stored doctorId (which we set as doctorEmail)
    return getAppointments().filter(a => a.doctorId === doctorEmail && a.status === 'approved');
}

export function getPendingAppointments(): Appointment[] {
    return getAppointments().filter(a => a.status === 'pending');
}

export function approveAndAssign(
    apptId: string,
    doctorId: string,
    doctorName: string,
): void {
    const all = getAppointments();
    const idx = all.findIndex(a => a.id === apptId);
    if (idx >= 0) {
        all[idx].status = 'approved';
        all[idx].doctorId = doctorId;
        all[idx].doctorName = doctorName;
        localStorage.setItem(KEY, JSON.stringify(all));
    }
}

export function rejectAppointment(apptId: string): void {
    const all = getAppointments();
    const idx = all.findIndex(a => a.id === apptId);
    if (idx >= 0) {
        all[idx].status = 'rejected';
        localStorage.setItem(KEY, JSON.stringify(all));
    }
}

export function generateId(): string {
    return 'APT-' + Date.now().toString(36).toUpperCase();
}
