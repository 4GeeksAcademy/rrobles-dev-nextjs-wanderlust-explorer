import Image from 'next/image';
import Link from 'next/link';
import type { Experience } from '@/types/experience';

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

// Componente presentacional: solo muestra lo que recibe por props
export default function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) {
  const { id, title, destination, category, price, rating, imageUrl } = experience;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-xl border border-gray-200 shadow-sm">
      <Link href={`/experiences/${id}`} className="group">
        <Image
          src={imageUrl}
          alt={title}
          width={600}
          height={400}
          className="h-auto w-full"
        />
        <h2 className="px-4 pt-3 font-semibold group-hover:text-sky-600">{title}</h2>
      </Link>

      {/* mt-auto alinea el pie de las tarjetas aunque los títulos ocupen distinto alto */}
      <p className="px-4 pt-1 text-sm opacity-70">
        {destination.city}, {destination.country}
      </p>
      <div className="mt-auto flex items-center justify-between gap-2 p-4">
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-800">
          {category}
        </span>
        <div className="flex gap-3 text-sm">
          <span aria-label={`Rating ${rating.toFixed(1)}`} role="img">
            ★ {rating.toFixed(1)}
          </span>
          <span className="font-semibold">${price}</span>
        </div>
      </div>

      {/* Hermano del Link, no hijo: un botón dentro de un link es HTML inválido */}
      <button
        type="button"
        onClick={() => onToggleFavorite(id)}
        aria-label={`Favorite ${title}`}
        aria-pressed={isFavorite}
        className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-xl text-rose-600 shadow hover:bg-white"
      >
        {isFavorite ? '♥' : '♡'}
      </button>
    </article>
  );
}
