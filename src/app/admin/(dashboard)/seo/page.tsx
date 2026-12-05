import { SeoManager } from '@/components/admin/collection-managers';
import { getPageSeoList } from '@/lib/cms/queries';

export default async function AdminSeoPage() {
  const records = await getPageSeoList();
  return <SeoManager initialRecords={records} />;
}
