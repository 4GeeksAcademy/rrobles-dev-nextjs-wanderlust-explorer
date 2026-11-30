import { useEffect, useRef } from 'react';

interface SearchBarProps {
  defaultValue: string;
  onSearch: (value: string) => void;
}

export default function SearchBar({ defaultValue, onSearch }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // defaultValue solo se lee al crear el input. Si la URL cambia desde fuera (ej. link
  // "Explore" del menú), actualizamos el texto, salvo mientras se escribe en él
  useEffect(() => {
    const input = inputRef.current;
    if (input && input !== document.activeElement) input.value = defaultValue;
  }, [defaultValue]);

  return (
    <div>
      <label htmlFor="search" className="sr-only">
        Search experiences
      </label>
      {/* No controlado: arranca con lo que trae la URL y luego el navegador maneja el texto */}
      <input
        ref={inputRef}
        id="search"
        type="search"
        placeholder="Search experiences..."
        defaultValue={defaultValue}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-background px-4 py-2"
      />
    </div>
  );
}
