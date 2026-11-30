'use client';

import ExperienceCard from '@/components/ExperienceCard';
import { useFavorites } from '@/context/FavoritesContext';
import { experiences } from '@/data/experiences';

export default function ExperiencesPage() {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Explore experiences</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            isFavorite={isFavorite(experience.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </>
  );
}
