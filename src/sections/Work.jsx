import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GalleryTile from "../components/GalleryTile";
import Placeholder from "../components/Placeholder";
import Photo from "../components/Photo";
import tattoo1 from "../assets/images/tattoo-1.jpg";
import tattoo2 from "../assets/images/tattoo-2.jpg";
import tiger from "../assets/images/tiger.jpg";
import filigree from "../assets/images/filigree.jpg";
import lotus from "../assets/images/lotus.jpg";
import thirdEye from "../assets/images/third-eye.jpg";
import cats from "../assets/images/cats.jpg";
import vineDotwork from "../assets/images/vine-dotwork.jpg";
import butterflyRed from "../assets/images/butterfly-red.jpg";

const items = [
  { id: 1, photo: tattoo1, label: "tattoo — dagger & ribbon, forearm" },
  { id: 2, photo: filigree, label: "tattoo — baroque filigree, shoulder" },
  { id: 3, photo: tiger, label: "tattoo — crimson tiger, ankle" },
  { id: 4, photo: cats, label: "tattoo — cats, forearm" },
  { id: 5, photo: vineDotwork, label: "tattoo — vine & dotwork, leg" },
  { id: 6, photo: tattoo2, label: "tattoo — knight medallion, forearm" },
  { id: 7, photo: lotus, label: "tattoo — lotus study, forearm" },
  { id: 8, photo: thirdEye, label: "tattoo — third eye, forearm" },
  { id: 9, photo: butterflyRed, label: "tattoo — linework butterfly, forearm" },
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

      <div className="masonry">
        {items.map((item) => (
          <GalleryTile key={item.id} item={item} onOpen={setSelected} />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="detail"
            className="fixed inset-0 z-50 flex items-center justify-center bg-ash-bg p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 1.04, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {selected.photo ? (
                <Photo
                  src={selected.photo}
                  alt={selected.label}
                  fit="contain"
                  className="max-h-[80vh] max-w-[85vw]"
                />
              ) : (
                <Placeholder
                  tone={selected.tone}
                  ratio={selected.ratio || "4/5"}
                  className="max-h-[80vh] w-[70vw] max-w-xl"
                />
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
