import type { Metadata } from 'next';
import { WorkDirectory } from '@/components/work/work-directory';
import {
  getPublishedIndustries,
  getPublishedProjects,
  getPublishedServices,
} from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Explore selected software engineering, cloud infrastructure, AI and digital transformation case studies from Niforix.',
};

export default async function WorkPage() {
  const [projects, industries, services] = await Promise.all([
    getPublishedProjects(),
    getPublishedIndustries(),
    getPublishedServices(),
  ]);

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate max-w-4xl space-y-5">
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl leading-[1.08]">
            Technology built to make everyday work easier.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
            Browse by industry or service to see how we help organisations build better software, move to the cloud, and modernise how they work.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-corporate">
          <WorkDirectory projects={projects} industries={industries} services={services} />
        </div>
      </section>
    </div>
  );
}
