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
    'See examples of websites, business portals, cloud upgrades, and helpful AI tools built by Niforix.',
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
            Pick an industry or service below to see how we build better tools, move businesses to the cloud, and save teams time.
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
