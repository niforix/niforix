import { HeroManager } from '@/components/admin/hero-manager';
import { getLatestHeroForAdmin } from '@/lib/cms/queries';

export default async function AdminHeroPage() {
  const hero = await getLatestHeroForAdmin();
  return <HeroManager initialHero={hero} />;
}
