import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import ExperienceDetail from '@/components/ExperienceDetail';
import { experiences } from '@/data/experiences';

export default function ExperienceDetailPage({
  params,
}: PageProps<'/experiences/[id]'>) {
  // El id solo se conoce al llegar la petición: con Cache Components, leerlo exige <Suspense>
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ExperienceById params={params} />
    </Suspense>
  );
}

// En esta versión de Next, params es una Promise: hay que usar await antes de leer el id
async function ExperienceById({
  params,
}: Pick<PageProps<'/experiences/[id]'>, 'params'>) {
  const { id } = await params;
  const experience = experiences.find((exp) => exp.id === id);

  // /experiences/999 no existe: mostramos la página 404 de Next.
  // notFound() devuelve "never", así que después del if TypeScript sabe que experience existe
  if (!experience) notFound();

  return <ExperienceDetail experience={experience} />;
}
