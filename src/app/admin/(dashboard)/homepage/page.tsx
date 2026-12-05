import { HomepageManager } from '@/components/admin/homepage-manager';
import { getHomepageSections } from '@/lib/cms/queries';

export default async function AdminHomepagePage() {
  const sections = await getHomepageSections(true);
  return <HomepageManager initialSections={sections} />;
}
