import { Suspense } from 'react';
import ExperienceExplorer from '@/components/ExperienceExplorer';

export default function ExperiencesPage() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Explore experiences</h1>
      <Suspense fallback={<p>Loading experiences...</p>}>
        <ExperienceExplorer />
      </Suspense>
    </section>
  );
}
