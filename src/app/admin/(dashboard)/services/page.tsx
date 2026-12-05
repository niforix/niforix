import { ServicesManager } from '@/components/admin/services-manager';
import { getPublishedServices } from '@/lib/cms/queries';

export default async function AdminServicesPage() {
  const services = await getPublishedServices(true);
  return <ServicesManager initialServices={services} />;
}
