import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { MdTranslate } from "react-icons/md";
import { useLanguage } from "../i18n/LanguageContext";

const options = [
  { code: "pt", short: "PT", labelKey: "portuguese" },
  { code: "en", short: "EN", labelKey: "english" },
];

export default function LanguageSwitch({ className = "" }) {
  const { language, setLanguage, copy } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const activeOption = options.find((option) => option.code === language);

  const chooseLanguage = (code) => {
    setLanguage(code);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative ${className}`}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={`${copy.common.language}: ${
          copy.common[activeOption.labelKey]
        }`}
        aria-expanded={open}
        aria-controls="language-options"
        title={copy.common.language}
        className={`w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
          open
            ? "bg-primary/15 border-primary/40 text-primary"
            : "bg-dark-3/70 border-white/10 text-gray-400 hover:text-primary hover:border-primary/40"
        }`}
      >
        <MdTranslate size={19} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="language-options"
            role="group"
            aria-label={copy.common.language}
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-full mt-2 z-50 w-48 origin-top-right glass rounded-xl p-1.5 shadow-xl shadow-black/40"
          >
            <p className="px-3 pt-1.5 pb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              {copy.common.language}
            </p>

            <div className="space-y-0.5">
              {options.map((option) => {
                const active = language === option.code;

                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => chooseLanguage(option.code)}
                    aria-pressed={active}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                      active
                        ? "bg-primary/15 text-primary"
                        : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                    }`}
                  >
                    <span className="shrink-0 rounded border border-white/10 bg-dark-4/80 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-gray-400">
                      {option.short}
                    </span>
                    <span className="flex-1 text-left">
                      {copy.common[option.labelKey]}
                    </span>
                    {active && (
                      <FiCheck className="shrink-0" size={15} aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
