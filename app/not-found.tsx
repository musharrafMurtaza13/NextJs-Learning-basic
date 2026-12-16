import type { Metadata } from 'next';
import NextLink from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found | Shoe Store',
  description: "Sorry, the page you're looking for doesn't exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-6xl font-bold">404</h1>
      <h2 className="text-2xl font-semibold">Page not found</h2>
      <p className="text-gray-500">
        We couldn't find that page. It may have moved or never existed.
      </p>
      <NextLink
        href="/"
        className="rounded-lg bg-black px-5 py-2 text-white hover:bg-gray-800"
      >
        Back to store
      </NextLink>
    </main>
  );
}