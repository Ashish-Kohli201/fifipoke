import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "../lib/gsapSetup";
import Placeholder from "../components/Placeholder";
import InkButton from "../components/InkButton";
import RequestForm from "../components/RequestForm";

const PRODUCT_NAME = "The aftercare set";
const PRODUCT_STORY =
  "This came out of a habit, not a business plan — the balm I kept mixing in small batches for my own clients because nothing on the shelf felt right for freshly poked skin. Unscented, light, and slow to absorb, so it sits where it's needed instead of sliding off. I still make it in the same small batches, by hand, between sessions.";
const PRODUCT_PRICE = "₹1,200";

export default function Shop() {
  const imgWrapRef = useRef(null);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgWrapRef.current, {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: imgWrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main>
      <div ref={imgWrapRef} className="h-[80vh] w-full overflow-hidden">
        <Placeholder
          tone="b"
          className="h-full w-full"
          label="photo — aftercare set, product shot"
        />
      </div>

      <section className="mx-auto max-w-2xl px-6 py-24 text-center md:py-32">
        <h1 className="font-serif text-4xl text-ash-ink md:text-5xl">{PRODUCT_NAME}</h1>

        <p className="mx-auto mt-8 max-w-xl text-[0.98rem] leading-relaxed text-ash-ink-soft">
          {PRODUCT_STORY}
        </p>

        <p className="mt-10 font-serif text-xl text-ash-ink">{PRODUCT_PRICE}</p>

        <div className="mt-8 flex justify-center">
          <AnimatePresence mode="wait">
            {!purchasing ? (
              <motion.div
                key="cta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <InkButton onClick={() => setPurchasing(true)}>Purchase</InkButton>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full text-left"
              >
                <RequestForm
                  title="Request to purchase"
                  description="Leave your details and Fifi will follow up to arrange payment and delivery."
                  prefillMessage={`I'd like to purchase ${PRODUCT_NAME} (${PRODUCT_PRICE}).`}
                  submitLabel="send request"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
