import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-5 pt-24">
      <div className="max-w-md">
        <p className="text-sm font-medium text-violet-soft">404</p>
        <h1 className="display mt-3 text-5xl">Page not found</h1>
        <p className="mt-4 text-mute">That page doesn&apos;t exist, or it hasn&apos;t been built yet.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-violet px-5 py-3 text-sm font-medium text-white hover:bg-violet-soft hover:text-ink"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
