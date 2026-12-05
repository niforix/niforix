import { ProjectsManager } from '@/components/admin/projects-manager';
import { getPublishedIndustries, getPublishedProjects } from '@/lib/cms/queries';

export default async function AdminProjectsPage() {
  const [projects, industries] = await Promise.all([
    getPublishedProjects(true),
    getPublishedIndustries(true),
  ]);
  return <ProjectsManager initialProjects={projects} industries={industries} />;
}
