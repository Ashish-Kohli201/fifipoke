import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GalleryTile from "../components/GalleryTile";
import Placeholder from "../components/Placeholder";
import Photo from "../components/Photo";
import tattoo1 from "../assets/images/tattoo-1.jpg";
import tattoo2 from "../assets/images/tattoo-2.jpg";
import tattoo3 from "../assets/images/tattoo-3-approach.jpg";

const items = [
  { id: 1, tone: "a", photo: tattoo1, label: "tattoo — dagger & ribbon, forearm", span: "aspect-[4/5] md:aspect-auto md:col-span-4 md:row-span-2" },
  { id: 2, tone: "b", label: "tattoo — dotwork detail", span: "aspect-[4/5] md:aspect-auto md:col-span-2 md:row-span-1" },
  { id: 3, tone: "c", label: "tattoo — wave line, wrist", span: "aspect-[4/5] md:aspect-auto md:col-span-2 md:row-span-1" },
  { id: 4, tone: "d", label: "tattoo — wide placement, ribs", span: "aspect-[16/9] md:aspect-auto md:col-span-6 md:row-span-1" },
  { id: 5, tone: "b", photo: tattoo3, label: "handpoke study — in progress", span: "aspect-[4/5] md:aspect-auto md:col-span-2 md:row-span-2" },
  { id: 6, tone: "a", photo: tattoo2, label: "tattoo — knight medallion, forearm", span: "aspect-[4/5] md:aspect-auto md:col-span-4 md:row-span-2" },
  { id: 7, tone: "c", label: "tattoo — minimal linework", span: "aspect-[4/5] md:aspect-auto md:col-span-3 md:row-span-1" },
  { id: 8, tone: "d", label: "tattoo — linear flower, ankle", span: "aspect-[4/5] md:aspect-auto md:col-span-3 md:row-span-1" },
];

export default function Work() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-28 md:py-40">
      <div className="mb-14 flex items-end justify-between md:mb-20">
        <div>
          <p className="eyebrow mb-4">work</p>
          <h2 className="font-serif text-3xl text-ash-ink md:text-4xl">Recent pieces.</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-6 md:auto-rows-[200px]">
        {items.map((item) => (
          <GalleryTile key={item.id} item={item} span={item.span} onOpen={setSelected} />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="detail"
            className="fixed inset-0 z-50 flex items-center justify-center bg-ash-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="h-full w-full"
              initial={{ scale: 1.04, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {selected.photo ? (
                <Photo src={selected.photo} alt={selected.label} className="h-full w-full" />
              ) : (
                <Placeholder tone={selected.tone} className="h-full w-full" />
              )}
            </motion.div>
            <span className="eyebrow absolute bottom-8 left-8 text-ash-ink/70">
              {selected.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
