import Photo from "../components/Photo";
import Reveal from "../components/Reveal";
import approachPhoto from "../assets/images/tattoo-3-approach.jpg";

const pillars = [
  {
    title: "Precision",
    body: "Every line is planned before it's placed - stencils, spacing, and skin all considered together, so the tattoo settles into the body rather than sitting on top of it.",
  },
  {
    title: "Hygiene",
    body: "Single-use needles, medical-grade sterilisation, and a workspace treated with the same care as the work itself. Nothing about the process is left to chance.",
  },
];

export default function Approach() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-28 md:py-40">
      <div className="grid grid-cols-12 gap-y-14 md:gap-x-8">
        <div className="col-span-12 md:col-span-6 md:col-start-1 flex flex-col justify-center gap-14">
          <p className="eyebrow">my approach</p>
          {pillars.map((p) => (
            <Reveal key={p.title} as="div" className="max-w-md">
              <h3 className="mb-4 font-serif text-2xl text-ash-ink md:text-3xl">
                {p.title}
              </h3>
              <p className="text-[0.98rem] leading-relaxed text-ash-ink-soft">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Photo
            src={approachPhoto}
            alt="Hands mid-tattoo, close up"
            ratio="736/1084"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
