import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center px-gutter text-center">
      <div>
        <p className="font-label text-xs uppercase tracking-[0.16em] text-muted-foreground">404</p>
        <h1 className="mt-3 text-3xl md:text-4xl">This page does not exist</h1>
        <p className="mx-auto mt-3 max-w-prose text-muted-foreground">
          The address may be mistyped, or the page may have moved.
        </p>
        <Link className="mt-8 inline-flex min-h-12 items-center rounded-md bg-accent px-6 font-semibold text-accent-foreground" to="/">Return to Madinah Dates</Link>
      </div>
    </main>
  )
}
