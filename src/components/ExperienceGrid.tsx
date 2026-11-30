import ExperienceCard from '@/components/ExperienceCard';
import type { Experience } from '@/types/experience';

interface ExperienceGridProps {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

// Presentacional: la comparten el explorador y la página de favoritos
export default function ExperienceGrid({
  experiences,
  isFavorite,
  onToggleFavorite,
}: ExperienceGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {experiences.map((experience) => (
        <ExperienceCard
          key={experience.id}
          experience={experience}
          isFavorite={isFavorite(experience.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
