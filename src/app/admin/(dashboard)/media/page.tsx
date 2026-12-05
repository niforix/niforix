import { MediaManager } from '@/components/admin/media-manager';
import { getMediaAssets } from '@/lib/cms/queries';

export default async function AdminMediaPage() {
  const assets = await getMediaAssets();
  return <MediaManager initialAssets={assets} />;
}
