import { TeamManager } from '@/components/admin/collection-managers';
import { getTeamMembers } from '@/lib/cms/queries';

export default async function AdminTeamPage() {
  const team = await getTeamMembers(true);
  return <TeamManager initialTeam={team} />;
}
