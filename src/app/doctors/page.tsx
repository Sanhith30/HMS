import { redirect } from 'next/navigation';

// /doctors redirects to the admin doctor management page
export default function DoctorsRedirect() {
    redirect('/admin/doctors');
}
