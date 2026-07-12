import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import InkButton from "../components/InkButton";
import RequestForm from "../components/RequestForm";

export default function Book() {
  const [started, setStarted] = useState(false);

  return (
    <main className="flex min-h-[calc(100vh-73px)] items-center justify-center px-6 py-20">
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="flex flex-col items-center gap-10 text-center"
          >
            <p className="max-w-sm font-serif text-2xl text-ash-ink md:text-3xl">
              Ready when you are.
            </p>
            <InkButton onClick={() => setStarted(true)}>Book a session</InkButton>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <RequestForm
              title="Book a session"
              description="Share a little about what you're after, and Fifi will reply to find a time that works."
              showDate
              submitLabel="request session"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
