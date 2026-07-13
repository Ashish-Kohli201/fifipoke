import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "../lib/gsapSetup";
import ProductPhoto from "../components/ProductPhoto";
import InkButton from "../components/InkButton";
import RequestForm from "../components/RequestForm";
import shopBox from "../assets/images/shop-1.jpg";
import shopContents from "../assets/images/shop-2.jpg";

const PRODUCT_NAME = "Fifi's handpoke tattoo kit";
const PRODUCT_PRICE = "₹3,200";

const paragraphs = [
  "Fifi's handpoke tattoo kit is carefully curated with top-rated supplies and designed for curious people to explore the art of handpoke tattooing. It comes with all the essential supplies you need to get started.",
  "With this kit you'll get a step-by-step booklet guide to walk you through the whole process, making it simple and approachable even if you're a complete beginner.",
  "This kit comes with a silicone pad to practice, or you can choose to tattoo yourself. Please note it is strictly for individuals 18 years and older.",
  "As a bonus, everyone who purchases this kit will also receive 10% off their next handpoke tattoo workshop, so you can take your handpoke journey even further.",
];

const disclaimer =
  "Disclaimer: if you decide to tattoo yourself or others using this kit, you do so at your own risk. We are not liable for any complications such as infections, improper healing, or unsatisfactory results. Always follow proper hygiene and safety practices when tattooing.";

function ZoomPhoto({ src, alt }) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(innerRef.current, {
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="overflow-hidden">
      <div ref={innerRef}>
        <ProductPhoto src={src} alt={alt} />
      </div>
    </div>
  );
}

export default function Shop() {
  const [purchasing, setPurchasing] = useState(false);

  return (
    <main>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 px-6 pt-10 sm:grid-cols-2 md:pt-16">
        <ZoomPhoto src={shopBox} alt={`${PRODUCT_NAME}, boxed`} />
        <ZoomPhoto src={shopContents} alt={`${PRODUCT_NAME}, contents`} />
      </div>

      <section className="mx-auto max-w-2xl px-6 py-20 text-center md:py-28">
        <h1 className="font-serif text-4xl text-ash-ink md:text-5xl">{PRODUCT_NAME}</h1>

        <div className="mx-auto mt-8 flex max-w-xl flex-col gap-5 text-left text-[0.98rem] leading-relaxed text-ash-ink-soft">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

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

        <p className="mx-auto mt-16 max-w-xl text-left text-xs leading-relaxed text-ash-ink-faint">
          {disclaimer}
        </p>
      </section>
    </main>
  );
}
