import { TestimonialsManager } from '@/components/admin/collection-managers';
import { getTestimonials } from '@/lib/cms/queries';

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonials(true);
  return <TestimonialsManager initialTestimonials={testimonials} />;
}
