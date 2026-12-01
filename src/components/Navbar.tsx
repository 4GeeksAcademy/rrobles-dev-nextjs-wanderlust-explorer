'use client'; // usa un hook (usePathname), así que tiene que correr en el navegador

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/experiences', label: 'Explore' },
  { href: '/favorites', label: 'Favorites' },
  { href: '/profile', label: 'Profile' },
];

export default function Navbar() {
  const pathname = usePathname();

  // '/' necesita comparación exacta: todas las rutas empiezan con '/'.
  // startsWith hace que /experiences/42 mantenga "Explore" activo.
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="border-b bg-white">
      {/* flex-wrap: en pantallas muy angostas los links bajan a una segunda línea */}
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-gray-900">
          Wanderlust
        </Link>
        <ul className="flex gap-3 text-sm sm:gap-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                className={
                  isActive(href)
                    ? 'font-semibold text-sky-600'
                    : 'text-gray-600 hover:text-gray-900'
                }
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}