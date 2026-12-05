import { NavigationManager } from '@/components/admin/collection-managers';
import { getNavigationItems } from '@/lib/cms/queries';

export default async function AdminNavigationPage() {
  const items = await getNavigationItems();
  return <NavigationManager initialItems={items} />;
}
