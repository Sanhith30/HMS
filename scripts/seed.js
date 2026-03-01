/**
 * Saveetha Medical HMS — Firebase Seed Script
 * 
 * Usage:
 *   1. Download your serviceAccountKey.json from Firebase Console →
 *      Project Settings → Service accounts → Generate new private key
 *   2. Place serviceAccountKey.json in D:\HMS\scripts\
 *   3. Run: node scripts/seed.js
 */

const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://hmss-a053a-default-rtdb.asia-southeast1.firebasedatabase.app",
});

const db = admin.firestore();
const auth = admin.auth();

// ─── Utility ───────────────────────────────────────────────────────────────
const ts = admin.firestore.FieldValue.serverTimestamp;

async function createUser(email, password, name, role, extraData = {}) {
    let uid;
    try {
        const record = await auth.createUser({ email, password, displayName: name });
        uid = record.uid;
        console.log(`  ✅ Auth user created: ${email}`);
    } catch (e) {
        if (e.code === "auth/email-already-exists") {
            const record = await auth.getUserByEmail(email);
            uid = record.uid;
            console.log(`  ♻️  Auth user already exists: ${email}`);
        } else throw e;
    }

    await db.collection("users").doc(uid).set({
        uid, email, name, role, createdAt: ts(), ...extraData,
    });

    return uid;
}

// ─── Departments ───────────────────────────────────────────────────────────
async function seedDepartments() {
    console.log("\n📦 Seeding departments...");
    const depts = [
        { name: "Cardiology", description: "Heart & cardiovascular care", beds: 40, icon: "❤️" },
        { name: "Neurology", description: "Brain & nervous system", beds: 30, icon: "🧠" },
        { name: "Orthopedics", description: "Bones, joints & muscles", beds: 50, icon: "🦴" },
        { name: "Pediatrics", description: "Children's healthcare", beds: 60, icon: "👶" },
        { name: "General Medicine", description: "Primary & preventive care", beds: 80, icon: "🩺" },
        { name: "Gynecology", description: "Women's health", beds: 35, icon: "🌸" },
        { name: "Radiology", description: "MRI, CT, X-Ray imaging", beds: 10, icon: "🔬" },
        { name: "Emergency", description: "24/7 emergency services", beds: 25, icon: "🚨" },
        { name: "Oncology", description: "Cancer care & treatment", beds: 40, icon: "🎗️" },
        { name: "Dermatology", description: "Skin, hair & nails", beds: 15, icon: "✨" },
    ];
    for (const dept of depts) {
        const ref = db.collection("departments").doc();
        await ref.set({ id: ref.id, ...dept, createdAt: ts() });
        console.log(`  ✅ ${dept.name}`);
    }
}

// ─── Doctors ───────────────────────────────────────────────────────────────
async function seedDoctors() {
    console.log("\n👨‍⚕️  Seeding doctors...");
    const doctors = [
        { name: "Dr. Arun Kumar", email: "arun.kumar@saveetha.com", dept: "Cardiology", experience: "15 yrs", rating: 4.9, fee: 800, phone: "+91 98765 11111", qualification: "MD, DM Cardiology (AIIMS)", bio: "Senior cardiologist with 15+ years in interventional cardiology." },
        { name: "Dr. Priya Singh", email: "priya.singh@saveetha.com", dept: "Neurology", experience: "12 yrs", rating: 4.8, fee: 900, phone: "+91 98765 22222", qualification: "MD, DM Neurology (CMC Vellore)", bio: "Expert in epilepsy, stroke, and movement disorders." },
        { name: "Dr. Ravi Shankar", email: "ravi.shankar@saveetha.com", dept: "Orthopedics", experience: "20 yrs", rating: 4.7, fee: 700, phone: "+91 98765 33333", qualification: "MS Orthopedics (JIPMER)", bio: "Joint replacement and sports medicine specialist." },
        { name: "Dr. Meena Patel", email: "meena.patel@saveetha.com", dept: "Pediatrics", experience: "10 yrs", rating: 4.9, fee: 600, phone: "+91 98765 44444", qualification: "MD Pediatrics (PGIMER)", bio: "Dedicated to child wellness and developmental care." },
        { name: "Dr. Suresh Kumar", email: "suresh.kumar@saveetha.com", dept: "General Medicine", experience: "18 yrs", rating: 4.6, fee: 500, phone: "+91 98765 55555", qualification: "MD General Medicine (Madras Medical College)", bio: "Comprehensive primary care and internal medicine specialist." },
        { name: "Dr. Lakshmi Devi", email: "lakshmi.devi@saveetha.com", dept: "Gynecology", experience: "14 yrs", rating: 4.8, fee: 850, phone: "+91 98765 66666", qualification: "MD, DGO Gynecology (Sri Ramachandra)", bio: "Expert in obstetrics, high-risk pregnancies, and laparoscopy." },
    ];

    for (const doc of doctors) {
        const uid = await createUser(doc.email, "Doctor@123", doc.name, "doctor");
        await db.collection("doctors").doc(uid).set({
            uid, ...doc, status: "active", totalPatients: 0, createdAt: ts(),
        });
    }
    return doctors;
}

// ─── Patients ────────────────────────────────────────────────────────────
async function seedPatients() {
    console.log("\n🧑‍💼 Seeding patients...");
    const patients = [
        { name: "Ramesh Kumar", email: "ramesh.kumar@gmail.com", age: 58, gender: "Male", bloodGroup: "B+", phone: "+91 98765 00001", address: "12 Gandhi Nagar, Chennai", condition: "Hypertension", doctorAssigned: "Cardiology" },
        { name: "Sunita Sharma", email: "sunita.sharma@gmail.com", age: 42, gender: "Female", bloodGroup: "O+", phone: "+91 98765 00002", address: "45 Anna Salai, Chennai", condition: "Cardiac Arrhythmia", doctorAssigned: "Cardiology" },
        { name: "Alwin Peter", email: "alwin.peter@gmail.com", age: 34, gender: "Male", bloodGroup: "A+", phone: "+91 98765 00003", address: "78 Mount Road, Chennai", condition: "Palpitations", doctorAssigned: "Cardiology" },
        { name: "Meghana Rao", email: "meghana.rao@gmail.com", age: 67, gender: "Female", bloodGroup: "AB+", phone: "+91 98765 00004", address: "23 T Nagar, Chennai", condition: "Post-CABG Recovery", doctorAssigned: "Cardiology" },
        { name: "Kiran Naidu", email: "kiran.naidu@gmail.com", age: 29, gender: "Male", bloodGroup: "O-", phone: "+91 98765 00005", address: "56 Vadapalani, Chennai", condition: "Stress-induced chest pain", doctorAssigned: "Cardiology" },
        { name: "Demo Patient", email: "patient@saveetha.com", age: 35, gender: "Male", bloodGroup: "O+", phone: "+91 98765 99999", address: "1 Hospital Road, Chennai", condition: "General checkup", doctorAssigned: "General Medicine" },
    ];

    const uids = [];
    for (const p of patients) {
        const uid = await createUser(p.email, "Patient@123", p.name, "patient");
        uids.push(uid);
        await db.collection("patients").doc(uid).set({
            uid, ...p, medicalHistory: [], insuranceId: null, createdAt: ts(),
        });
    }
    return uids;
}

// ─── Admin ───────────────────────────────────────────────────────────────
async function seedAdmin() {
    console.log("\n🛡️  Seeding admin...");
    const uid = await createUser("admin@saveetha.com", "Admin@123", "Hospital Admin", "admin");
    await db.collection("admins").doc(uid).set({
        uid, name: "Hospital Admin", email: "admin@saveetha.com", role: "admin",
        permissions: ["all"], createdAt: ts(),
    });
}

// ─── Rooms & Wards ────────────────────────────────────────────────────────
async function seedRooms() {
    console.log("\n🛏️  Seeding rooms & wards...");
    const wards = [
        { name: "General Ward A", floor: "Ground Floor", totalBeds: 20, availableBeds: 8, type: "general" },
        { name: "ICU", floor: "2nd Floor", totalBeds: 10, availableBeds: 3, type: "icu" },
        { name: "Women's Ward", floor: "1st Floor", totalBeds: 15, availableBeds: 5, type: "general" },
        { name: "Cardiac ICU (CICU)", floor: "2nd Floor", totalBeds: 8, availableBeds: 2, type: "icu" },
        { name: "Pediatric Ward", floor: "3rd Floor", totalBeds: 20, availableBeds: 10, type: "pediatric" },
    ];
    for (const ward of wards) {
        const ref = db.collection("wards").doc();
        await ref.set({ id: ref.id, ...ward, createdAt: ts() });
        console.log(`  ✅ ${ward.name}`);
    }
}

// ─── Appointments ─────────────────────────────────────────────────────────
async function seedAppointments(patientUids) {
    console.log("\n📅 Seeding appointments...");
    const appointments = [
        { patientName: "Ramesh Kumar", doctorName: "Dr. Arun Kumar", dept: "Cardiology", date: "2024-03-05", time: "10:30", status: "confirmed", type: "Follow-up", fee: 800, reason: "Blood pressure review" },
        { patientName: "Sunita Sharma", doctorName: "Dr. Arun Kumar", dept: "Cardiology", date: "2024-03-12", time: "14:00", status: "scheduled", type: "Consultation", fee: 800, reason: "Chest pain evaluation" },
        { patientName: "Alwin Peter", doctorName: "Dr. Arun Kumar", dept: "Cardiology", date: "2024-02-20", time: "11:00", status: "completed", type: "Consultation", fee: 800, reason: "Palpitations" },
        { patientName: "Meghana Rao", doctorName: "Dr. Priya Singh", dept: "Neurology", date: "2024-02-18", time: "09:30", status: "completed", type: "Review", fee: 900, reason: "Post-surgery review" },
        { patientName: "Kiran Naidu", doctorName: "Dr. Suresh Kumar", dept: "General Medicine", date: "2024-02-14", time: "15:00", status: "cancelled", type: "Consultation", fee: 500, reason: "General checkup" },
    ];
    for (let i = 0; i < appointments.length && i < patientUids.length; i++) {
        const ref = db.collection("appointments").doc();
        await ref.set({
            id: ref.id,
            patientId: patientUids[i],
            ...appointments[i],
            createdAt: ts(),
        });
        console.log(`  ✅ Appointment: ${appointments[i].patientName} → ${appointments[i].doctorName}`);
    }
}

// ─── Bills ────────────────────────────────────────────────────────────────
async function seedBills(patientUids) {
    console.log("\n💳 Seeding bills...");
    const bills = [
        { patientName: "Ramesh Kumar", dept: "Cardiology", items: [{ desc: "Consultation", amount: 800 }, { desc: "ECG", amount: 500 }, { desc: "Medicines", amount: 1200 }], total: 2500, status: "paid", paymentMethod: "UPI" },
        { patientName: "Sunita Sharma", dept: "Neurology", items: [{ desc: "Consultation", amount: 900 }, { desc: "MRI Brain", amount: 4500 }], total: 5400, status: "unpaid", paymentMethod: null },
        { patientName: "Alwin Peter", dept: "Cardiology", items: [{ desc: "Consultation", amount: 800 }, { desc: "Blood Test", amount: 600 }], total: 1400, status: "paid", paymentMethod: "Card" },
    ];
    for (let i = 0; i < bills.length && i < patientUids.length; i++) {
        const ref = db.collection("bills").doc();
        await ref.set({ id: ref.id, patientId: patientUids[i], date: "2024-02-28", ...bills[i], createdAt: ts() });
        console.log(`  ✅ Bill: ${bills[i].patientName} — ₹${bills[i].total}`);
    }
}

// ─── Lab Tests ────────────────────────────────────────────────────────────
async function seedLabs(patientUids) {
    console.log("\n🔬 Seeding lab tests...");
    const labs = [
        { patientName: "Ramesh Kumar", test: "Complete Blood Count (CBC)", requestedBy: "Dr. Arun Kumar", date: "2024-02-28", status: "completed", result: "Normal — all values within range" },
        { patientName: "Sunita Sharma", test: "MRI Brain", requestedBy: "Dr. Priya Singh", date: "2024-02-26", status: "pending", result: null },
        { patientName: "Alwin Peter", test: "Lipid Profile", requestedBy: "Dr. Arun Kumar", date: "2024-02-22", status: "completed", result: "Borderline high cholesterol (LDL 145)" },
        { patientName: "Kiran Naidu", test: "Thyroid Function Test", requestedBy: "Dr. Suresh Kumar", date: "2024-02-18", status: "completed", result: "Hypothyroidism detected (TSH 8.2)" },
    ];
    for (let i = 0; i < labs.length && i < patientUids.length; i++) {
        const ref = db.collection("labs").doc();
        await ref.set({ id: ref.id, patientId: patientUids[i], ...labs[i], createdAt: ts() });
        console.log(`  ✅ Lab: ${labs[i].test}`);
    }
}

// ─── Pharmacy ─────────────────────────────────────────────────────────────
async function seedPharmacy() {
    console.log("\n💊 Seeding pharmacy inventory...");
    const medicines = [
        { name: "Amlodipine 5mg", category: "Cardiac", stock: 450, unit: "tablets", threshold: 100, price: 2.5, expiry: "2025-12" },
        { name: "Metoprolol 25mg", category: "Cardiac", stock: 320, unit: "tablets", threshold: 80, price: 3.2, expiry: "2026-03" },
        { name: "Atorvastatin 20mg", category: "Lipid", stock: 28, unit: "tablets", threshold: 100, price: 4.1, expiry: "2025-06" },
        { name: "Aspirin 75mg", category: "Antiplatelet", stock: 890, unit: "tablets", threshold: 200, price: 1.2, expiry: "2026-01" },
        { name: "Sumatriptan 50mg", category: "Neurology", stock: 45, unit: "tablets", threshold: 60, price: 18.0, expiry: "2025-09" },
        { name: "Amoxicillin 500mg", category: "Antibiotic", stock: 650, unit: "capsules", threshold: 100, price: 5.5, expiry: "2026-02" },
        { name: "Ibuprofen 400mg", category: "NSAID", stock: 12, unit: "tablets", threshold: 200, price: 2.0, expiry: "2025-08" },
        { name: "Paracetamol 500mg", category: "Analgesic", stock: 1200, unit: "tablets", threshold: 300, price: 0.8, expiry: "2026-06" },
    ];
    for (const med of medicines) {
        const ref = db.collection("pharmacy").doc();
        await ref.set({ id: ref.id, ...med, createdAt: ts() });
        console.log(`  ✅ ${med.name} (stock: ${med.stock})`);
    }
}

// ─── Feedback ─────────────────────────────────────────────────────────────
async function seedFeedback(patientUids) {
    console.log("\n⭐ Seeding feedback...");
    const feedbacks = [
        { patientName: "Ramesh Kumar", doctor: "Dr. Arun Kumar", dept: "Cardiology", rating: 5, comment: "Excellent care! The digital system made everything very convenient.", category: "Doctor" },
        { patientName: "Sunita Sharma", doctor: "Dr. Priya Singh", dept: "Neurology", rating: 4, comment: "Very good experience. Minor wait time but overall excellent.", category: "Service" },
        { patientName: "Alwin Peter", doctor: "Dr. Ravi Shankar", dept: "Orthopedics", rating: 5, comment: "Best orthopedic care ever! Highly recommend Saveetha Medical.", category: "Doctor" },
    ];
    for (let i = 0; i < feedbacks.length && i < patientUids.length; i++) {
        const ref = db.collection("feedback").doc();
        await ref.set({ id: ref.id, patientId: patientUids[i], date: "2024-02-28", ...feedbacks[i], createdAt: ts() });
        console.log(`  ✅ Feedback from ${feedbacks[i].patientName}`);
    }
}

// ─── Main ─────────────────────────────────────────────────────────────────
async function main() {
    console.log("🏥 Saveetha Medical HMS — Database Seeder");
    console.log("=========================================");
    console.log(`📡 Project: hmss-a053a\n`);

    try {
        await seedDepartments();
        await seedAdmin();
        await seedDoctors();
        const patientUids = await seedPatients();
        await seedRooms();
        await seedAppointments(patientUids);
        await seedBills(patientUids);
        await seedLabs(patientUids);
        await seedPharmacy();
        await seedFeedback(patientUids);

        console.log("\n✅ DATABASE SEEDED SUCCESSFULLY!");
        console.log("\n🔑 Demo Login Credentials:");
        console.log("─────────────────────────────────────────");
        console.log("  Admin:   admin@saveetha.com   / Admin@123");
        console.log("  Doctor:  arun.kumar@saveetha.com / Doctor@123");
        console.log("  Patient: patient@saveetha.com  / Patient@123");
        console.log("─────────────────────────────────────────");
        console.log("\n🌐 Open: http://localhost:3000");
    } catch (err) {
        console.error("\n❌ Seed failed:", err.message);
        console.error(err);
    } finally {
        process.exit(0);
    }
}

main();
