'use client';

import Link from 'next/link';
import ExperienceGrid from '@/components/ExperienceGrid';
import { useFavorites } from '@/context/FavoritesContext';
import { experiences } from '@/data/experiences';

export default function FavoritesPage() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  // Se deriva en cada render: al desmarcar un corazón, la tarjeta desaparece sola
  const favorites = experiences.filter((e) => favoriteIds.includes(e.id));

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Your favorites</h1>
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <p>You haven&apos;t saved any experiences yet</p>
          <Link
            href="/experiences"
            className="rounded-full bg-sky-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-700"
          >
            Explore experiences
          </Link>
        </div>
      ) : (
        <ExperienceGrid
          experiences={favorites}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </section>
  );
}
