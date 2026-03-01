'use client';

import Link from 'next/link';
import { useState, useRef } from 'react';
import { Phone, Calendar, Heart, ArrowRight, Building2, Stethoscope, Star, Users, BedDouble, MapPin, ChevronDown, ChevronUp, Microscope, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

// ─── DATA FROM smc.saveetha.com ──────────────────────────────────────────────

const ACHIEVEMENTS = [
  { icon: '🏆', title: 'QS Platinum Plus', badge: 'International', desc: 'The ONLY institution in India to secure the prestigious QS IGuage Platinum Plus ranking for high research output.' },
  { icon: '📊', title: 'NIRF 2025: Rank 11', badge: 'National', desc: 'Ranked #3 in Tamil Nadu after MMC & CMC. Best private medical college in Chennai.' },
  { icon: '🦠', title: 'Top 5 COVID Hospital', badge: 'Ministry Recognized', desc: 'Recognized by the Union Health Minister among India\'s top 5 COVID hospitals — treated 5,000+ pandemic patients.' },
  { icon: '🫀', title: 'CPR World Record', badge: 'Guinness', desc: 'Trained over 30,000 people in CPR on a single day — officially recognized in the Guinness Book of World Records.' },
  { icon: '🏅', title: 'Relay World Record', badge: 'Guinness', desc: '2,700 relay participants in CPR training — breaking Australia\'s previous world record.' },
  { icon: '🌟', title: 'Student World Record', badge: 'Guinness', desc: 'Student Padmavathy (2nd Year) secured a Guinness record for creating health awareness for maximum patients in a day.' },
];

const INNOVATIONS = [
  { icon: '👥', title: 'Small Group Teaching', desc: "India's ONLY medical school fostering Small Group Learning — a revolution in medical education." },
  { icon: '🎓', title: '500+ MD/MS Faculty', desc: 'Twice the faculty, double the expertise. Most MD/MS qualified faculty in Tamil Nadu.' },
  { icon: '🤖', title: 'Robotic Surgery', desc: "India's most economical Robotic Surgery — High Precision, Low Cost, Better Health Outcomes." },
  { icon: '🧬', title: 'Digital Anatomy', desc: "India's First Digital Anatomy Printer — Vivid, Precise, Engaging Learning for Tomorrow's Pioneers." },
  { icon: '📚', title: 'Activity-based Learning', desc: 'Exclusive Interactive Teaching with Multi-Layered Learning Algorithm, unlocking limitless potential.' },
  { icon: '🛏️', title: '1700+ Beds', desc: '1700 beds, countless clinical cases — turning medical training into real-life experience.' },
  { icon: '🔬', title: 'Research in Curriculum', desc: 'Where Curriculum Meets Innovation — Fostering Research Skills, Fuelling Medical Breakthroughs.' },
  { icon: '📝', title: 'NEXT Exam Training', desc: "Unlock Your Full Potential with Expert Guidance for India's NEXT Exit Exam." },
  { icon: '💉', title: 'ECMO Machine', desc: 'A life-saving Beacon — Defying Medical Limits, offering precious second chances.' },
  { icon: '⭐', title: '12 Super Specialities', desc: 'A Spectrum of Expertise — Cultivating Specialized Skills, Advancing Medical Frontiers.' },
  { icon: '🧪', title: 'Dry Biochemistry', desc: 'Reinventing Laboratory Learning — Transforming Traditional Education, Inspiring Future Biochemists.' },
  { icon: '🔭', title: 'Endoscopic Simulators', desc: 'Realistic Practice with Innovative Endoscopic Simulators — Shaping Tomorrow\'s Healthcare Today.' },
  { icon: '🎯', title: 'Laparoscopic Simulator', desc: 'Precision Practice for Perfection — Fostering Skill Mastery, Enhancing Patient Safety.' },
  { icon: '⚡', title: 'RF Ablation', desc: 'Harnessing Radio Frequencies for Healing — Championing Non-invasive Treatments.' },
  { icon: '🫁', title: 'Video Bronchoscope', desc: 'Visualizing Respiratory Pathways — Offering Accurate Diagnoses, Guiding Effective Treatments.' },
  { icon: '📡', title: '2×128 CT Scanner', desc: 'High Definition Imaging — Unveiling Detailed Anatomy, Guiding Accurate Diagnoses.' },
  { icon: '🧲', title: '3 Tesla MRI', desc: 'Peerless Precision, Unparalleled Clarity — Advancing Diagnostic Excellence.' },
  { icon: '🖥️', title: 'C-Arm', desc: 'Real-time Imaging for Real-life Solutions — Enhancing Surgical Precision, Promoting Patient Safety.' },
];

const SUPER_SPECIALITY = [
  { name: 'CTVS', full: 'Cardio Thoracic Vascular Surgery' },
  { name: 'Neurosurgery', full: 'Super Speciality PG Program' },
  { name: 'Urology', full: 'Super Speciality PG Program' },
  { name: 'Cardiology', full: 'Super Speciality PG Program' },
  { name: 'Nephrology', full: 'Super Speciality PG Program' },
  { name: 'Vascular Surgery', full: 'Super Speciality PG Program' },
  { name: 'Neurology', full: 'Super Speciality PG Program' },
  { name: 'Neonatology', full: 'Super Speciality PG Program' },
  { name: 'Critical Care Unit', full: 'CCU' },
  { name: 'Surgical Gastroenterology', full: 'Super Speciality PG' },
  { name: 'Medical Gastroenterology', full: 'Super Speciality PG' },
  { name: 'Medical Oncology', full: 'Super Speciality PG' },
  { name: 'Interventional Radiology', full: 'Super Speciality PG' },
  { name: 'Pediatric Surgery', full: 'Super Speciality PG' },
  { name: 'Rheumatology', full: 'Super Speciality PG' },
  { name: 'CGHR', full: 'Center for Global Health Research' },
];

const BROAD_SPECIALITY = [
  'General Medicine', 'General Surgery', 'Obstetrics & Gynaecology', 'Paediatrics',
  'Psychiatry', 'ENT', 'Ophthalmology', 'Pulmonology', 'Dermatology',
];

const BASIC_SPECIALITY = [
  'Anatomy (SAVANT)', 'Physiology', 'Biochemistry', 'Pathology',
  'Microbiology', 'Pharmacology', 'Forensic Medicine', 'Community Medicine',
];

const PROFESSORS = [
  'Dr. Chitra S', 'Dr. Rajalakshmi K V', 'Dr. Hephzibah Kirubamani N', 'Dr. Raja Purushothaman J',
  'Dr. Dobson Dominic', 'Dr. Ananthakumar P K', 'Dr. Suryapriya R', 'Dr. Saranya C',
  'Dr. Asha A', 'Dr. Arunthathy T', 'Dr. SameenTaj', 'Dr. Varadharaju B', 'Dr. Jayakumar S',
  'Dr. Shiva P', 'Dr. Yuvaraj M', 'Dr. Nalini Jeyaprakash', 'Dr. Surya Rao R V M',
  'Dr. Vijayan B', 'Dr. Dinesh Kumar', 'Dr. Santhosh Kumar K', 'Dr. Mari Raj I',
  'Dr. Thilagavathi V', 'Dr. Gurupavan Kumar Ganta', 'Dr. Kishore N', 'Dr. Nidhi Sharma',
  'Dr. Alagar Raja D', 'Dr. Yachendra V S G', 'Dr. Sonti Sulochana', 'Dr. Narasimhalu CRV',
  'Dr. Muthuvel E', 'Dr. Khalilur Rahman', 'Dr. Sanjeev Kumar Puri', 'Dr. Kannan R',
  'Dr. Thirunavukkarasu J', 'Dr. Vasudevan D', 'Dr. Ananthi N', 'Dr. Anita Ramesh',
  'Dr. Padmaraj R', 'Dr. Thirumavalavan R', 'Dr. Sampath Kumar P', 'Dr. Magesh Kumar S',
  'Dr. Kamaraj V', 'Dr. Subrammaniyan SR', 'Dr. Narayanasamy AG', 'Dr. Iniyan S',
  'Dr. Manoj Kumar L', 'Dr. Navin Balasubramanian', 'Dr. Jagadeesan M',
  'Dr. Panimalar A Veeramani V', 'Dr. Rajalekshmi M', 'Dr. Niranjanan M Raghavan',
  'Dr. Griffin M', 'Dr. Vinothkanna S', 'Dr. Shanthi E', 'Dr. Siva Sankar M',
  'Dr. Volga H', 'Dr. Nagarajan D', 'Dr. Narayanamurthy S', 'Dr. Gomathy Parsuraman',
  'Dr. Marun Raj G', 'Dr. Praveen K', 'Dr. Gunasekaran', 'Dr. Latha N',
  'Dr. Sukumar R', 'Dr. Pradeep K', 'Dr. Yogesh Mohan', 'Dr. Sridevi M',
  'Dr. Rajesh S', 'Dr. Raman K', 'Dr. Jayaganesh P', 'Dr. Ashok Kumar B',
  'Dr. Parimala A', 'Dr. Sudarshan PB', 'Dr. Sundaravadanan BS', 'Dr. Vijayalakshmi S',
  'Dr. Navaneetha Krishnan S', 'Dr. Gunasekaran K', 'Dr. Saveetha V',
  'Dr. Nitesh Kumar Rathi', 'Dr. Paarthipan N', 'Dr. Vijayakumar J',
  'Dr. Krishnarajasekhar O R', 'Dr. Shanthi Nambi', 'Dr. Muthukumaran G',
  'Dr. Gangadharan V', 'Dr. Gowri Shankar A', 'Dr. Meenakshi K',
];

const ASSOCIATE_PROFESSORS = [
  'Dr. Karthika Rajendran', 'Dr. Suma S', 'Dr. Suresh R', 'Dr. Vaanmathi A S',
  'Dr. Rahul Raj C L', 'Dr. Anbu Maran P M', 'Dr. Touzeen Hussain', 'Dr. Mohanapriya D',
  'Dr. Shaan Raj S', 'Dr. Benjamin Vinodh J', 'Dr. Girimurugan N', 'Dr. Anand K H',
  'Dr. Vidhyasagar K', 'Dr. Nisha B', 'Dr. Manoj Prabakar R', 'Dr. Mohammed Adil A M',
  'Dr. Chandrasekar M', 'Dr. Abiramasundari V K', 'Dr. Anand Prasath J',
  'Dr. Priyadharshini V', 'Dr. Ajay Chandrasekar V S', 'Dr. Sharada R G',
  'Dr. Dev Krishna Bharathi C', 'Dr. Chaudhary Devanand Gulab', 'Dr. Merriwin D',
  'Dr. Preetha Selva', 'Dr. Divya N', 'Dr. Aruna D', 'Dr. Vikrannth V',
  'Dr. Shyam Sudhakar S', 'Dr. Tasneem Banu', 'Dr. Ravichandaran P', 'Dr. Jai Durairaj P',
  'Dr. Evelyn Elizabeth Ebenezer', 'Dr. Kavitha K', 'Dr. Subbalakshmi E', 'Dr. Manju N V',
  'Dr. Shiny Chrism Queen Nesan G', 'Dr. Swetha S', 'Dr. Raadhika Shree',
  'Dr. Thillaikkarasi A', 'Dr. Yamuna Devi M S', 'Dr. Sarah Grace Priyadharshini',
  'Dr. Kaavya S', 'Dr. Shruthi P', 'Dr. Laya Mahadevan', 'Dr. Sudha V',
  'Dr. Deena Sangeetha C', 'Dr. Neelu Sree P', 'Dr. Lingaraj Jayalakshmi',
  'Dr. Kedari GSR', 'Dr. Vijayalakshmi B', 'Dr. Gunapriya Raghunath',
  'Dr. Elilarasi S', 'Dr. Indhumathi E', 'Dr. Rathna A', 'Dr. Radha Kumar',
  'Dr. Chandraleka G S', 'Dr. Muthulatha N', 'Dr. Lakshmi R',
  'Dr. Ponnambala Namasivayam', 'Dr. Shruthi Kamal V', 'Dr. Jayashree K',
  'Dr. Premkumar M', 'Dr. Shami Kumar R P',
];

const ASSISTANT_PROFESSORS = [
  'Dr. Sheba Mariam Jacob', 'Dr. Niveda Ramachandran', 'Dr. Kavitha P', 'Dr. Neha Mariam Joseps',
  'Dr. Tirumalasetty Sriharsha', 'Dr. Keerthana D', 'Dr. Niveditha', 'Dr. Shanthi Priya D',
  'Dr. Sushmita Vinod', 'Dr. Catherine', 'Dr. Keerthi Sri A S', 'Dr. Preethi Subalakshmi E',
  'Dr. Nikitha C', 'Dr. Kalaimani S', 'Dr. Lakshmipriya Asokan', 'Dr. Lavanya R',
  'Dr. Merin Jacob', 'Dr. Gowtham H', 'Dr. Saranya P', 'Dr. Dadhich Arthi',
  'Dr. Niranjni S', 'Dr. Abinaya V G', 'Dr. Nandhini R', 'Dr. Shanthini V',
  'Dr. Sri Vaishnavi K N', 'Dr. Fathima Afshan H S', 'Dr. Evangeline Christable M',
  'Dr. Monisha Madhumita', 'Dr. Nithya Ragavi Rajendran', 'Dr. Vaishnavi Cheruvu',
  'Dr. Rehab Yasir Nainar', 'Dr. Angusubalakshmi R', 'Dr. Samya J', 'Dr. Samuel Dev Merlin',
  'Dr. Nithin Diwagar K', 'Dr. Veena V', 'Dr. Archana Kumari', 'Dr. Vijaya Jothi T',
  'Dr. Joshua Rajan X', 'Dr. Kannah E', 'Dr. Venkat Raghavan A T M', 'Dr. Sathish Kumar M',
  'Dr. Praveen Ganesh Natarajan', 'Dr. Harish S', 'Dr. Nikitha M', 'Dr. Abbirami G R',
  'Dr. Sudhesshna Devi H P', 'Dr. Sowmitha S G', 'Dr. Lavanya L', 'Dr. Yamini A',
  'Dr. Priya Aarthy A', 'Dr. Vinushya S', 'Dr. Shapna Lakshmi T', 'Dr. Krishnapriyanka K J',
  'Dr. Preethi S', 'Dr. Sathishkumar Arone', 'Dr. Pujitha D S', 'Dr. Padmini P J',
  'Dr. Akanksha Singh Chandel', 'Dr. Lavanya P', 'Dr. Nithya R', 'Dr. Madumathy R',
  'Dr. Abyramy Balasundaram', 'Dr. Nanditha Gudi', 'Dr. Bhuvaneshwari G',
  'Dr. Aswini Kolakumar', 'Dr. Ponambalaganapathi', 'Dr. Nishaanth M K',
  'Dr. Charumathi B', 'Dr. Sathesh Kumar B M', 'Dr. Lakshmi Priyaa R V',
  'Dr. Monica Daisy T', 'Dr. Sathya Priya S', 'Dr. Dhanya Menon', 'Dr. Hemalathaa R',
  'Dr. Dheeptha Shrine G', 'Dr. Anusha Rebecca R', 'Dr. Suresh Kumar I',
  'Dr. Tharaka Senathirajah', 'Dr. Prasanth G', 'Dr. Bharathi B',
  'Dr. Sujatha Narayanan', 'Dr. Margaret Harriet Priya J', 'Dr. Sathish Anand V S',
  'Dr. Deepthi N', 'Dr. Raja Jayakumar', 'Dr. Vindhya D',
];

const STATS = [
  { label: 'Beds', value: '1700+', icon: <BedDouble size={20} /> },
  { label: 'Doctors', value: '500+', icon: <Stethoscope size={20} /> },
  { label: 'Support Staff', value: '2000+', icon: <Users size={20} /> },
  { label: 'Departments', value: '30+', icon: <Building2 size={20} /> },
  { label: 'Patients/Day', value: '5K+', icon: <Heart size={20} /> },
  { label: 'Publications', value: '5000+', icon: <Microscope size={20} /> },
  { label: 'Super Specialities', value: '16', icon: <Star size={20} /> },
  { label: 'Campus (Acres)', value: '110', icon: <MapPin size={20} /> },
];

// ─── Animations ─────────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const popIn = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', bounce: 0.4, duration: 0.8 } }
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [facultyTab, setFacultyTab] = useState<'professor' | 'associate' | 'assistant'>('professor');
  const [showAllFaculty, setShowAllFaculty] = useState(false);
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 1000], [1, 1.15]);
  const heroOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  const activeFaculty = facultyTab === 'professor' ? PROFESSORS : facultyTab === 'associate' ? ASSOCIATE_PROFESSORS : ASSISTANT_PROFESSORS;
  const displayedFaculty = showAllFaculty ? activeFaculty : activeFaculty.slice(0, 24);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", color: '#111827', background: '#F8FAFC', overflowX: 'hidden' }}>

      {/* ── NAVBAR ─────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(5,14,30,0.8)', backdropFilter: 'blur(24px) saturate(180%)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(0,102,255,0.3)' }}>
              <Heart size={20} color="white" fill="white" />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, color: 'white', letterSpacing: '-0.3px' }}>SAVEETHA MEDICAL</div>
              <div style={{ fontSize: 10, color: '#00B8D9', letterSpacing: '0.15em', fontWeight: 700 }}>COLLEGE & HOSPITAL</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            {[['About', '#story'], ['Departments', '#departments'], ['Innovations', '#innovations'], ['Faculty', '#faculty']].map(([l, h]) => (
              <a key={l} href={h} style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => (e.currentTarget.style.color = 'white')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}>{l}</a>
            ))}
            <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.1)' }} />
            <Link href="/login" style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.08)', color: 'white', padding: '10px 20px', borderRadius: 12, fontSize: 13, fontWeight: 700, textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)', transition: 'all 0.2s' }} onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#0066FF'; }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'white'; }}>
              HMS Portal <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO (3D Cinematic) ───────────────────────────────────────────────── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', marginTop: -72 }}>

        {/* Parallax Image Background */}
        <motion.div
          style={{
            position: 'absolute', inset: -100,
            backgroundImage: "url('https://images.squarespace-cdn.com/content/v1/63c2540b5bfcfc7e01382877/c40240da-89c3-4dff-a420-bef829664487/smc.jpg?format=2500w')",
            backgroundSize: 'cover', backgroundPosition: 'center',
            scale: heroParallax, zIndex: 0
          }}
        />

        {/* Deep Gradients & Vignette */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(140deg, rgba(3,10,24,0.95) 0%, rgba(3,10,24,0.7) 30%, rgba(0,60,200,0.5) 100%)', zIndex: 1 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.8) 120%)', zIndex: 2 }} />

        {/* 3D Floating Orbs */}
        <motion.div animate={{ y: [0, -40, 0], rotate: [0, 180, 360] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} style={{ position: 'absolute', top: '15%', right: '15%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,184,217,0.3) 0%, transparent 70%)', filter: 'blur(30px)', zIndex: 3 }} />
        <motion.div animate={{ y: [0, 50, 0], scale: [1, 1.2, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', bottom: '10%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,102,255,0.2) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 3 }} />

        {/* Content Box */}
        <motion.div style={{ opacity: heroOpacity, maxWidth: 1300, margin: '0 auto', padding: '120px 24px', position: 'relative', zIndex: 10, width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'center' }}>
            <motion.div
              initial="hidden" animate="visible" variants={staggerContainer}
              style={{ perspective: 1000 }}
            >
              <motion.div variants={fadeUp} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', borderRadius: 24, padding: '8px 20px', marginBottom: 24 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 10px #22C55E' }} />
                <span style={{ fontSize: 13, color: 'white', fontWeight: 700, letterSpacing: '0.06em' }}>INDIA'S TOP 11 MEDICAL COLLEGE</span>
              </motion.div>

              <motion.h1 variants={fadeUp} style={{ fontSize: '4.5vw', fontWeight: 900, color: 'white', lineHeight: 1.05, letterSpacing: '-2px', marginBottom: 24 }}>
                Experience the{' '}
                <span style={{ background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 4px 20px rgba(96,165,250,0.3))' }}>Pinnacle</span><br />
                of Healthcare
              </motion.h1>

              <motion.p variants={fadeUp} style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: 40, fontWeight: 400, maxWidth: 540 }}>
                Tamil Nadu's highest-ranked private medical college. Driven by AI, world-class research, and unparalleled clinical expertise.
              </motion.p>

              <motion.div variants={fadeUp} style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Link href="/register" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'white', color: '#030816', padding: '18px 32px', borderRadius: 14, fontSize: 15, fontWeight: 800, textDecoration: 'none', transition: 'all 0.2s', boxShadow: '0 10px 30px rgba(255,255,255,0.15)' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(255,255,255,0.25)'; }} onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 10px 30px rgba(255,255,255,0.15)'; }}>
                  <Calendar size={18} /> Book Appointment
                </Link>
                <a href="tel:102" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(239,68,68,0.1)', color: '#F87171', padding: '18px 32px', borderRadius: 14, fontSize: 15, fontWeight: 800, textDecoration: 'none', border: '1px solid rgba(239,68,68,0.3)', backdropFilter: 'blur(10px)', transition: 'all 0.2s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; }}>
                  Emergency ER
                </a>
              </motion.div>
            </motion.div>

            {/* 3D Tilt Stats Grid */}
            <motion.div
              initial="hidden" animate="visible" variants={staggerContainer}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, perspective: 1200 }}
            >
              {STATS.map((s, i) => (
                <motion.div
                  key={i} variants={popIn}
                  whileHover={{ scale: 1.05, rotateX: 10, rotateY: -10, zIndex: 10 }}
                  style={{
                    background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20,
                    padding: '24px', textAlign: 'center',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 20px 40px rgba(0,0,0,0.3)',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div style={{ color: '#00B8D9', marginBottom: 12, display: 'flex', justifyContent: 'center', transform: 'translateZ(20px)' }}>{s.icon}</div>
                  <div style={{ fontSize: 36, fontWeight: 900, color: 'white', letterSpacing: '-1px', transform: 'translateZ(30px)' }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4, fontWeight: 600, transform: 'translateZ(10px)' }}>{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── OUR STORY (Cinematic Text Reveal) ──────────────────────────────────────────── */}
      <motion.section
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        id="story" style={{ background: 'white', padding: '120px 24px', position: 'relative' }}
      >
        <div style={{ maxWidth: 1300, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <motion.div variants={fadeUp}>
              <div style={{ display: 'inline-block', background: '#f1f5f9', color: '#0f172a', padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 800, letterSpacing: '0.1em', marginBottom: 16 }}>OUR STORY</div>
              <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: '-1.5px', marginBottom: 24, lineHeight: 1.1, color: '#020617' }}>A Legacy of Vision & Ceaseless Labor.</h2>
              <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.8, marginBottom: 20 }}>
                Founded in <strong>2008 by Dr. N.M. Veeraiyan</strong>, Saveetha Medical College is a testament to the transformative power of vision. Nestled in Chennai, it has become a beacon of scientific innovation.
              </p>
              <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.8, marginBottom: 32 }}>
                Today it is a vast healthcare complex treating over <strong>5,000 patients daily</strong>. The college secured the <strong style={{ color: '#0066FF' }}>QS Platinum Plus accreditation</strong> — the ONLY institution in India with this honor.
              </p>
              <div style={{ borderLeft: '4px solid #0066FF', paddingLeft: 24, paddingVertical: 8 }}>
                <p style={{ fontStyle: 'italic', color: '#0f172a', fontSize: 18, fontWeight: 600, lineHeight: 1.6 }}>"To be, and to be recognized for setting the standards of excellence in education and high-quality scientific research."</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: -20, background: 'linear-gradient(135deg, #e0e7ff, #fae8ff)', filter: 'blur(40px)', opacity: 0.5, borderRadius: '50%', zIndex: 0 }} />
              <div style={{ position: 'relative', background: '#0f172a', borderRadius: 32, padding: '40px', color: 'white', zIndex: 1, boxShadow: '0 24px 60px rgba(15,23,42,0.2)' }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>👨‍⚕️</div>
                <div style={{ fontSize: 24, fontWeight: 900, marginBottom: 8 }}>Dr. N.M. Veeraiyan</div>
                <div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 20, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Founder Chancellor, SIMATS</div>
                <div style={{ height: 1, width: '100%', background: 'rgba(255,255,255,0.1)', marginBottom: 20 }} />
                <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  The driving force behind an extraordinary campus that has enriched thousands of lives through jobs, philanthropy, social service, and affordable high-quality healthcare.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ── ACHIEVEMENTS (Hover 3D Interactions) ───────────────────────────────────────── */}
      <motion.section
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        id="achievements" style={{ background: '#f8fafc', padding: '120px 24px' }}
      >
        <div style={{ maxWidth: 1300, margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ display: 'inline-block', background: '#FEF9C3', color: '#CA8A04', padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 800, letterSpacing: '0.1em', marginBottom: 16 }}>GLOBAL RECOGNITION</div>
            <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: '-1.5px', color: '#020617', marginBottom: 16 }}>Unmatched Achievements</h2>
            <p style={{ fontSize: 18, color: '#475569', maxWidth: 640, margin: '0 auto' }}>Three Guinness World Records, QS Platinum Plus, NIRF Top 11 — setting global benchmarks in healthcare & research.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {ACHIEVEMENTS.map((a, i) => (
              <motion.div
                key={i} variants={fadeUp}
                whileHover={{ y: -10, scale: 1.02, boxShadow: '0 24px 50px rgba(0,0,0,0.08)' }}
                style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 24, padding: '36px', transition: 'box-shadow 0.3s' }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ fontSize: 48, filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))' }}>{a.icon}</div>
                  <span style={{ fontSize: 11, fontWeight: 800, background: '#f1f5f9', color: '#0f172a', padding: '4px 12px', borderRadius: 20 }}>{a.badge}</span>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 12 }}>{a.title}</div>
                <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.7 }}>{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── INFRASTRUCTURE (Bento Grid) ──────────────────────────────────── */}
      <motion.section
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        id="infrastructure" style={{ background: '#020617', padding: '120px 24px', color: 'white' }}
      >
        <div style={{ maxWidth: 1300, margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ display: 'inline-block', background: 'rgba(56,189,248,0.15)', color: '#38bdf8', padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 800, letterSpacing: '0.1em', marginBottom: 16, border: '1px solid rgba(56,189,248,0.3)' }}>AESTHETIC & FUNCTIONAL</div>
            <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: '-1.5px', marginBottom: 16 }}>World-Class Facilities</h2>
            <p style={{ fontSize: 18, color: '#94a3b8', maxWidth: 600, margin: '0 auto' }}>Spaces designed to inspire, educate, heal, and innovate. 100% paperless, entirely air-conditioned.</p>
          </motion.div>

          {/* Photo Grid — Bento Style */}
          <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: '300px 300px', gap: 20, marginBottom: 80 }}>
            {[
              { url: 'https://images.squarespace-cdn.com/content/v1/6461137574dccf6fafa0d2b2/4420a568-30b4-4fab-9130-e36a877b307f/PHOTO-2023-06-27-21-15-10.jpg?format=1000w', label: 'DEMO Halls', span: 'col-span-1' },
              { url: 'https://images.squarespace-cdn.com/content/v1/6461137574dccf6fafa0d2b2/316c6a0a-da94-4e41-b8d0-8dd120c797f3/IMG_7871.jpeg?format=1000w', label: 'Lecture Theatres', span: 'col-span-2' },
              { url: 'https://images.squarespace-cdn.com/content/v1/6461137574dccf6fafa0d2b2/24de6633-ee20-4056-b9b5-1a2de823cdf4/DSC_7082.jpg?format=1000w', label: 'Integrated Clinics', span: 'col-span-2' },
              { url: 'https://images.squarespace-cdn.com/content/v1/6461137574dccf6fafa0d2b2/ba094783-1a37-4b58-8f05-1aa17e4a795a/71c0aca4-fce0-49b6-b44a-ee9e03c4360c.jpeg?format=1000w', label: 'Modern Campus', span: 'col-span-1' },
            ].map((img, i) => (
              <motion.div
                key={i} whileHover={{ scale: 0.98 }}
                style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', cursor: 'pointer', gridColumn: img.span === 'col-span-2' ? 'span 2' : 'span 1' }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt={img.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', bottom: 24, left: 24 }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: 'white' }}>{img.label}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>Explore <ArrowUpRight size={14} /></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer style={{ background: '#020617', padding: '80px 24px 40px', color: '#94a3b8', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1300, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 64, marginBottom: 60 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #0066FF, #00B8D9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Heart size={20} color="white" fill="white" />
                </div>
                <span style={{ fontSize: 16, fontWeight: 900, color: 'white', letterSpacing: '-0.5px' }}>SAVEETHA MEDICAL</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.8, marginBottom: 24, maxWidth: 360 }}>NIRF 2025: Rank 11 · QS Platinum Plus · 3× Guinness World Records · Part of SIMATS University. Est. 2008 by Dr. N.M. Veeraiyan.</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={16} color="#38bdf8" />
                <span style={{ fontSize: 14, color: 'white', fontWeight: 800 }}>1800 - 123 - SIMATS</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: 'white', marginBottom: 20, letterSpacing: '0.05em' }}>QUICK LINKS</div>
              {['Departments', 'Admissions', 'Innovations', 'Infrastructure', 'NIRF Data'].map(l => <div key={l} style={{ fontSize: 14, marginBottom: 12, cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'white'} onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}>{l}</div>)}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: 'white', marginBottom: 20, letterSpacing: '0.05em' }}>HOSPITAL</div>
              {['Emergency', 'Book Appointment', 'Insurance', 'Corporate Hospital', 'Jobs'].map(l => <div key={l} style={{ fontSize: 14, marginBottom: 12, cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'white'} onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}>{l}</div>)}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: 'white', marginBottom: 20, letterSpacing: '0.05em' }}>PORTALS</div>
              <Link href="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', color: 'white', padding: '12px 16px', borderRadius: 12, fontSize: 14, fontWeight: 700, textDecoration: 'none', marginBottom: 12, border: '1px solid rgba(255,255,255,0.1)', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>Staff Dashboard <ArrowRight size={16} /></Link>
              <Link href="/register" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#0066FF', color: 'white', padding: '12px 16px', borderRadius: 12, fontSize: 14, fontWeight: 700, textDecoration: 'none', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#0052cc'} onMouseLeave={e => e.currentTarget.style.background = '#0066FF'}>Patient Portal <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 32, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <span style={{ fontSize: 13 }}>© 2024 Saveetha Medical College & Hospital. All rights reserved.</span>
            <span style={{ fontSize: 13 }}>Chembarambakkam, Chennai · <a href="https://www.smc.saveetha.com" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 600 }}>smc.saveetha.com</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
