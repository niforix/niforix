import { IndustriesManager } from '@/components/admin/industries-manager';
import { getPublishedIndustries } from '@/lib/cms/queries';

export default async function AdminIndustriesPage() {
  const industries = await getPublishedIndustries(true);
  return <IndustriesManager initialIndustries={industries} />;
}
