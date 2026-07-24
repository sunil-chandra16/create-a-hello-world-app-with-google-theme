const GOOGLE_COLORS = [
  { letter: 'H', color: 'var(--chart-1)' },
  { letter: 'e', color: 'var(--chart-2)' },
  { letter: 'l', color: 'var(--chart-3)' },
  { letter: 'l', color: 'var(--chart-4)' },
  { letter: 'o', color: 'var(--chart-5)' },
] as const

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <h1 className="font-heading text-6xl font-bold tracking-tight sm:text-8xl">
        {GOOGLE_COLORS.map(({ letter, color }, i) => (
          <span key={i} style={{ color }}>
            {letter}
          </span>
        ))}
        <span className="text-foreground">, World</span>
      </h1>
      <p className="max-w-prose text-lg text-muted-foreground">
        A friendly little starting point, dressed in Google&rsquo;s colors.
      </p>
    </main>
  )
}
