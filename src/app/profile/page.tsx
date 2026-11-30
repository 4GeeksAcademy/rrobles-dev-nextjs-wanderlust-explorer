'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '@/context/FavoritesContext';

// Usuario simulado: no hay autenticación en este proyecto
const user = {
  name: 'Alex Rivera',
  city: 'Valparaíso, Chile',
  memberSince: 'March 2024',
  bio: 'Slow traveler who plans trips around local food, coastal hikes and the occasional sailing day.',
  avatarUrl: 'https://picsum.photos/seed/avatar/200/200',
};

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-3xl font-bold">Profile</h1>

      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <Image
          src={user.avatarUrl}
          alt={`Avatar of ${user.name}`}
          width={200}
          height={200}
          className="h-28 w-28 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="text-sm opacity-70">
            {user.city} · Member since {user.memberSince}
          </p>
          <p>{user.bio}</p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 rounded-xl border border-gray-200 p-6 shadow-sm">
        <p className="text-sm opacity-70">Saved favorites</p>
        <p className="text-4xl font-bold">{favoriteIds.length}</p>
        <Link href="/favorites" className="text-sm text-sky-600 hover:underline">
          See my favorites
        </Link>
      </div>
    </section>
  );
}
