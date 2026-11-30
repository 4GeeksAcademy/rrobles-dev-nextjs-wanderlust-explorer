'use client';

import ExperienceCard from '@/components/ExperienceCard';
import FilterBar from '@/components/FilterBar';
import SearchBar from '@/components/SearchBar';
import { useFavorites } from '@/context/FavoritesContext';
import { experiences } from '@/data/experiences';
import { useFilters } from '@/hooks/useFilters';

// El dataset es fijo, así que la lista de países se calcula una sola vez
const countries = [...new Set(experiences.map((e) => e.destination.country))].sort();

// Contenedor: obtiene el estado y lo reparte por props
export default function ExperienceExplorer() {
  const { filters, setFilter, filteredExperiences } = useFilters(experiences);
  const { isFavorite, toggleFavorite } = useFavorites();
  const count = filteredExperiences.length;

  return (
    <div className="flex flex-col gap-4">
      <SearchBar
        defaultValue={filters.search}
        onSearch={(value) => setFilter('search', value)}
      />
      <FilterBar
        category={filters.category}
        destination={filters.destination}
        countries={countries}
        onChange={setFilter}
      />
      <p aria-live="polite" className="text-sm opacity-70">
        {count} {count === 1 ? 'experience' : 'experiences'}
      </p>

      {count === 0 ? (
        <p className="py-12 text-center">No se encontraron resultados</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              isFavorite={isFavorite(experience.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
