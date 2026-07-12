import Placeholder from "../components/Placeholder";
import Reveal from "../components/Reveal";
import ScatteredWall from "../components/ScatteredWall";
import InkButton from "../components/InkButton";

const paragraphs = [
  "Fifi runs small handpoke workshops out of the studio — a few hours learning the fundamentals of stick-and-poke on practice skin, not on each other.",
  "It's built for beginners: no experience needed, just curiosity and a steady hand. Materials, sterilised equipment, and guidance are all included.",
  "Sessions run in small groups of four, roughly three hours, with enough one-on-one time that nobody's left practicing alone.",
];

export default function Workshop() {
  return (
    <main>
      <section className="relative mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-12 md:col-span-7 md:col-start-1 md:row-start-1">
            <Placeholder
              tone="c"
              ratio="4/5"
              label="photo — workshop in session"
              className="w-full"
              style={{
                maskImage: "linear-gradient(to right, black 60%, transparent 96%)",
                WebkitMaskImage: "linear-gradient(to right, black 60%, transparent 96%)",
              }}
            />
          </div>

          <div className="col-span-12 md:col-span-7 md:col-start-6 md:row-start-1 flex flex-col justify-center gap-8 pt-10 md:pl-8 md:pt-0">
            <div>
              <p className="eyebrow mb-4">workshop</p>
              <Reveal as="h1" className="max-w-md font-serif text-3xl leading-[1.15] text-ash-ink md:text-4xl">
                Learn to handpoke.
              </Reveal>
            </div>

            <Reveal
              lines={paragraphs}
              lineTag="p"
              className="flex max-w-md flex-col gap-5"
              lineClassName="!block text-[0.98rem] leading-relaxed text-ash-ink-soft"
              stagger={0.18}
            />
          </div>
        </div>
      </section>

      <section className="relative py-10 md:py-16">
        <div className="mx-auto mb-10 max-w-[1400px] px-6">
          <p className="eyebrow">a look inside</p>
        </div>
        <ScatteredWall />
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-20 text-center md:py-28">
        <InkButton to="/book">Book a workshop spot</InkButton>
      </section>
    </main>
  );
}
