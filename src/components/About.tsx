export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="reveal text-4xl font-bold tracking-[-0.03em] sm:text-5xl">About</h2>
      <div className="mt-8 grid gap-10 lg:grid-cols-[2fr_1fr] lg:gap-20">
        <p className="reveal text-2xl leading-snug tracking-tight text-pretty sm:text-3xl">
          Open Source Paradise is a community-driven platform dedicated to helping Unity developers discover free
          projects, learn new techniques, and create their own games.
        </p>
        <div className="reveal border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <h3 className="font-semibold">Respect the creators</h3>
          <p className="mt-2 text-muted">
            Free to download does not always mean open source. Each project belongs to its original creator, so follow
            its license before you publish or share your version.
          </p>
        </div>
      </div>
    </section>
  )
}
