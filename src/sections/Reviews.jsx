const reviews = [
  { quote: "Fifi took the time to understand exactly what I wanted before a single line was placed. It felt less like a transaction and more like a collaboration.", source: "Google review" },
  { quote: "The studio is calm, spotless, and unhurried — I never once felt rushed through the process.", source: "Google review" },
  { quote: "My handpoke piece healed beautifully. You can tell how much care goes into the placement and spacing.", source: "Google review" },
  { quote: "Best tattoo experience I've had in Delhi. Precise linework and genuinely thoughtful about hygiene.", source: "Google review" },
  { quote: "She listens. The final design was better than what I originally asked for.", source: "Google review" },
];

function QuoteCard({ quote, source }) {
  return (
    <div className="w-[min(80vw,420px)] shrink-0 rounded-sm bg-ash-fill/60 px-8 py-10">
      <p className="font-serif text-lg italic leading-relaxed text-ash-ink md:text-xl">
        &ldquo;{quote}&rdquo;
      </p>
      <p className="eyebrow mt-6">★ {source}</p>
    </div>
  );
}

export default function Reviews() {
  const track = [...reviews, ...reviews];

  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto mb-14 max-w-[1400px] px-6 md:mb-20">
        <p className="eyebrow mb-4">reviews</p>
        <h2 className="font-serif text-3xl text-ash-ink md:text-4xl">Kind words.</h2>
      </div>

      <div className="overflow-hidden">
        <div className="marquee-track flex w-max gap-6 px-6">
          {track.map((r, i) => (
            <QuoteCard key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
