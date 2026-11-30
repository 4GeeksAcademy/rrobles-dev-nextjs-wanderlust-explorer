import { Suspense } from 'react';

export default function ExperienceDetailPage({
  params,
}: PageProps<'/experiences/[id]'>) {
  // El id solo se conoce al llegar la petición: con Cache Components, leerlo exige <Suspense>
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ExperienceId params={params} />
    </Suspense>
  );
}

// En esta versión de Next, params es una Promise: hay que usar await antes de leer el id
async function ExperienceId({
  params,
}: Pick<PageProps<'/experiences/[id]'>, 'params'>) {
  const { id } = await params;

  return <h1 className="text-2xl font-bold">Experience {id}</h1>;
}
