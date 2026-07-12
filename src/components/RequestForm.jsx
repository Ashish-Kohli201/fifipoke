import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import InkButton from "./InkButton";

const fieldClass =
  "border-b border-ash-line bg-transparent py-2 text-ash-ink outline-none transition-colors focus:border-ash-ink";

/**
 * Custom-styled request form standing in for a real scheduling/checkout
 * backend — used by both Book (session request) and Shop (purchase
 * request) so the two flows feel like siblings, not bolted-on widgets.
 */
export default function RequestForm({
  title,
  description,
  showDate = false,
  prefillMessage = "",
  submitLabel = "send request",
}) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="flex flex-col gap-7"
          >
            <div>
              <p className="eyebrow mb-3">{title}</p>
              {description && (
                <p className="text-sm leading-relaxed text-ash-ink-soft">{description}</p>
              )}
            </div>

            <label className="flex flex-col gap-2">
              <span className="nav-label">name</span>
              <input required type="text" className={fieldClass} />
            </label>

            <label className="flex flex-col gap-2">
              <span className="nav-label">email</span>
              <input required type="email" className={fieldClass} />
            </label>

            {showDate && (
              <label className="flex flex-col gap-2">
                <span className="nav-label">preferred date</span>
                <input type="date" className={fieldClass} />
              </label>
            )}

            <label className="flex flex-col gap-2">
              <span className="nav-label">message</span>
              <textarea rows={3} defaultValue={prefillMessage} className={`resize-none ${fieldClass}`} />
            </label>

            <InkButton type="submit" className="mt-2 self-start">
              {submitLabel}
            </InkButton>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="py-10 text-center"
          >
            <p className="font-serif text-2xl text-ash-ink">Thank you.</p>
            <p className="mt-3 text-sm text-ash-ink-soft">Fifi will be in touch shortly.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
