import Photo from "../components/Photo";
import Reveal from "../components/Reveal";
import aboutPhoto from "../assets/images/about.jpg";

const paragraphs = [
  "Fifi works between handpoke and machine — two disciplines, one intention: marks that feel considered, not decorative.",
  "Every piece starts as a conversation. She listens first, sketches second, and treats each collaboration as a quiet negotiation between what you want and what will actually sit well on skin, years from now.",
  "Based in New Delhi, she keeps a small, unhurried studio — one client, one sitting, full attention.",
];

export default function About() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-28 md:py-40">
      <div className="grid grid-cols-12 gap-y-10">
        <div className="col-span-12 md:col-span-7 md:col-start-1 md:row-start-1">
          <Photo
            src={aboutPhoto}
            alt="Fifi at work in the studio"
            ratio="4/5"
            className="w-full"
            style={{
              maskImage:
                "linear-gradient(to right, black 60%, transparent 96%)",
              WebkitMaskImage:
                "linear-gradient(to right, black 60%, transparent 96%)",
            }}
          />
        </div>

        <div className="col-span-12 md:col-span-7 md:col-start-6 md:row-start-1 flex flex-col justify-center gap-8 pl-0 pt-10 md:pl-8 md:pt-0">
          <div>
            <p className="eyebrow mb-4">about</p>
            <Reveal as="h2" className="max-w-md font-serif text-3xl leading-[1.15] text-ash-ink md:text-4xl">
              A practice built on patience.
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
  );
}
