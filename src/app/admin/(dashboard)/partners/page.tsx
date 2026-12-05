import { PartnersManager } from '@/components/admin/collection-managers';
import { getPartners } from '@/lib/cms/queries';

export default async function AdminPartnersPage() {
  const partners = await getPartners(true);
  return <PartnersManager initialPartners={partners} />;
}
