import { getProjects, getInquiries } from '@/lib/db';
import AdminDashboard from './AdminDashboard';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const projects = getProjects();
  const inquiries = getInquiries();

  return <AdminDashboard initialProjects={projects} initialInquiries={inquiries} />;
}
