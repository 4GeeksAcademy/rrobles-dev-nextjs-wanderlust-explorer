import type { FilterKey } from '@/hooks/useFilters';
import { CATEGORIES } from '@/types/experience';

interface FilterBarProps {
  category: string;
  destination: string;
  countries: string[];
  onChange: (key: FilterKey, value: string) => void;
}

const selectClassName = 'rounded-lg border border-gray-300 bg-background px-3 py-2';

export default function FilterBar({
  category,
  destination,
  countries,
  onChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <select
        aria-label="Category"
        value={category}
        onChange={(e) => onChange('category', e.target.value)}
        className={selectClassName}
      >
        <option value="">All categories</option>
        {CATEGORIES.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <select
        aria-label="Destination"
        value={destination}
        onChange={(e) => onChange('destination', e.target.value)}
        className={selectClassName}
      >
        <option value="">All destinations</option>
        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>
    </div>
  );
}
