'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '@/context/FavoritesContext';
import type { Experience } from '@/types/experience';

export default function ExperienceDetail({ experience }: { experience: Experience }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  // Efecto: sincronizar algo FUERA de React (el título de la pestaña) con los datos
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${experience.title} | Wanderlust Explorer`;

    // Limpieza: al salir de la página devolvemos el título anterior
    return () => {
      document.title = previousTitle;
    };
  }, [experience.title]); // se vuelve a ejecutar solo si cambia el título

  const { id, title, description, destination, category, price, rating, imageUrl } =
    experience;
  const favorite = isFavorite(id);

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-5">
      <Link href="/experiences" className="self-start text-sm text-sky-600 hover:underline">
        ← Back to experiences
      </Link>

      {/* preload: es la imagen principal de la página */}
      <Image
        src={imageUrl}
        alt={title}
        width={1200}
        height={800}
        preload
        className="h-auto w-full rounded-xl"
      />

      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="opacity-70">
            {destination.city}, {destination.country}
          </p>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-800">
            {category}
          </span>
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(id)}
          aria-label={`Favorite ${title}`}
          aria-pressed={favorite}
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-2xl text-rose-600 shadow-sm hover:bg-rose-50"
        >
          {favorite ? '♥' : '♡'}
        </button>
      </div>

      <p className="text-lg leading-8">{description}</p>

      <div className="flex gap-6 text-lg">
        <span aria-label={`Rating ${rating.toFixed(1)}`} role="img">
          ★ {rating.toFixed(1)}
        </span>
        <span className="font-semibold">${price}</span>
      </div>
    </article>
  );
}
