import Photo from "../components/Photo";
import Reveal from "../components/Reveal";
import ScatteredWall from "../components/ScatteredWall";
import InkButton from "../components/InkButton";
import workshopHeader from "../assets/images/workshop-header.jpg";

const introParagraphs = [
  "Ever wondered what it feels like to tattoo without a machine?",
  "Handpoke is just you, the needle, and your rhythm. In my sessions, I teach the foundations: safe setup, depth control, and how to build clean, steady lines.",
  "Want to practice on your own? Start with my handpoke kit.",
];

const coverList = [
  "Tools and materials used in handpoke",
  "Setting up a clean and safe workspace",
  "Basic hygiene principles and cross-contamination awareness",
  "Skin preparation and aftercare fundamentals",
  "Needle depth and hand control",
  "Line consistency and rhythm",
];

export default function Workshop() {
  return (
    <main>
      <section className="relative mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-12 md:col-span-7 md:col-start-1 md:row-start-1">
            <Photo
              src={workshopHeader}
              alt="Handpoke workshop, supplies laid out"
              className="w-full"
              style={{
                maskImage: "linear-gradient(to right, black 60%, transparent 96%)",
                WebkitMaskImage: "linear-gradient(to right, black 60%, transparent 96%)",
              }}
            />
          </div>

          <div className="col-span-12 md:col-span-7 md:col-start-6 md:row-start-1 flex flex-col justify-center gap-8 pt-10 md:pl-8 md:pt-0">
            <div>
              <p className="eyebrow mb-4">handpoke workshop</p>
              <Reveal as="h1" className="max-w-md font-serif text-3xl leading-[1.15] text-ash-ink md:text-4xl">
                Learn the art of handpoke tattooing.
              </Reveal>
            </div>

            <Reveal
              lines={introParagraphs}
              lineTag="p"
              className="flex max-w-md flex-col gap-5"
              lineClassName="!block text-[0.98rem] leading-relaxed text-ash-ink-soft"
              stagger={0.18}
            />

            <InkButton to="/shop" className="self-start">
              Buy kit
            </InkButton>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-[1400px] px-6 pb-24 md:pb-32">
        <div className="mx-auto max-w-2xl">
          <Reveal as="h2" className="mb-10 font-serif text-2xl text-ash-ink md:text-3xl">
            About the workshop
          </Reveal>

          <div className="flex flex-col gap-6 text-[0.98rem] leading-relaxed text-ash-ink-soft">
            <p>
              The workshop begins with an introduction to handpoke tattooing, its history,
              its differences from machine work, and why precision and patience are
              essential to the process.
            </p>

            <div>
              <p className="mb-3">From there, I cover:</p>
              <ul className="flex flex-col gap-2">
                {coverList.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p>
              Participants practice on synthetic skin and observe a live demonstration to
              understand technique more closely.
            </p>

            <p>The focus is always on foundation, safety, and respect for the craft.</p>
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
