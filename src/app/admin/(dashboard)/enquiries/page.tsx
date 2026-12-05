import { EnquiriesManager } from '@/components/admin/enquiries-manager';
import { getEnquiries } from '@/lib/cms/queries';

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiries();
  return <EnquiriesManager initialEnquiries={enquiries} />;
}
