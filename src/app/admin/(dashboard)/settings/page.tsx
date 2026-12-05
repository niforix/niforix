import { SettingsManager } from '@/components/admin/settings-manager';
import { getWebsiteSettings } from '@/lib/cms/queries';

export default async function AdminSettingsPage() {
  const settings = await getWebsiteSettings();
  return <SettingsManager initialSettings={settings} />;
}
