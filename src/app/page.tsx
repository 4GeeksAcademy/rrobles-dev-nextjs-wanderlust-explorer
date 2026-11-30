import Link from 'next/link';

export default function Home() {
  return (
    <section className="flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Discover your next adventure
      </h1>
      <p className="max-w-xl text-lg opacity-70">
        Find and save unique travel experiences around the world.
      </p>
      <Link
        href="/experiences"
        className="rounded-full bg-sky-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-700"
      >
        Explore experiences
      </Link>
    </section>
  );
}
