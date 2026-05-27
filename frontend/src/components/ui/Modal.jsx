import { AnimatePresence, motion } from "framer-motion";
import Button from "./Button";

export default function Modal({
  cancelLabel = "Cancel",
  children,
  confirmLabel = "Confirm",
  isOpen,
  onClose,
  onConfirm,
  title,
}) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="absolute inset-0 z-40 grid place-items-center bg-slate-950/25 px-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <motion.div
            aria-modal="true"
            className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-widget dark:border-white/10 dark:bg-slate-900"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            role="dialog"
          >
            <h2 className="text-base font-semibold text-slate-950 dark:text-white">{title}</h2>
            <div className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{children}</div>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="subtle" size="sm" onClick={onClose}>
                {cancelLabel}
              </Button>
              <Button variant="danger" size="sm" onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
