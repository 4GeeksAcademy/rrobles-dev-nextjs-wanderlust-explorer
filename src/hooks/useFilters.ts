'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Experience } from '@/types/experience';

export type FilterKey = 'search' | 'category' | 'destination';

export function useFilters(experiences: Experience[]) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // 1. LEER: la URL es la única fuente de verdad de los filtros
  const filters = {
    search: searchParams.get('search') ?? '',
    category: searchParams.get('category') ?? '',
    destination: searchParams.get('destination') ?? '',
  };

  // 2. ESCRIBIR: copiamos los params actuales y cambiamos solo uno,
  //    así un filtro no borra a los otros
  const setFilter = (key: FilterKey, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key); // vacío = sin filtro, y la URL queda limpia
    const query = params.toString();
    // replace (no push): cada tecla no llena el historial del botón "atrás"
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  // 3. FILTRAR
  // trim: una búsqueda de solo espacios equivale a no buscar nada
  const term = filters.search.trim();
  // Escapamos los caracteres especiales para que "(" o "+" no rompan la app
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Sin flag "g": con ella, test() recordaría la posición entre un título y otro
  const searchRegex = new RegExp(escaped, 'i');

  // Un filtro vacío devuelve true, así cada uno funciona solo o combinado
  const filteredExperiences = experiences.filter((exp) => {
    const matchesSearch = !term || searchRegex.test(exp.title);
    const matchesCategory = !filters.category || exp.category === filters.category;
    const matchesDestination =
      !filters.destination || exp.destination.country === filters.destination;

    return matchesSearch && matchesCategory && matchesDestination;
  });

  return { filters, setFilter, filteredExperiences };
}
