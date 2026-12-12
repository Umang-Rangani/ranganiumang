import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

function Toast({ type = "success", message, onClose, duration = 4000 }) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  const toastConfig = {
    success: {
      icon: CheckCircle2,
      color: "#10b981",
      title: "Success",
    },
    error: {
      icon: AlertCircle,
      color: "#ef4444",
      title: "Error",
    },
    info: {
      icon: Info,
      color: "#3b82f6",
      title: "Information",
    },
  };

  const config = toastConfig[type] || toastConfig.info;
  const Icon = config.icon;

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed right-5 top-5 z-[9999] flex w-[calc(100%-2.5rem)] max-w-sm items-start gap-3 rounded-2xl border p-4 shadow-2xl"
          style={{
            background: "var(--surface)",
            borderColor: "var(--bg)",
            color: "var(--text)",
          }}
          role="alert"
          aria-live="polite"
        >
          <Icon
            size={22}
            className="mt-0.5 shrink-0"
            style={{ color: config.color }}
          />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold">{config.title}</p>
            <p
              className="mt-1 text-sm leading-5"
              style={{ color: "var(--muted)" }}
            >
              {message}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notification"
            className="rounded-lg p-1 transition hover:bg-[var(--bg)]"
            style={{ color: "var(--muted)" }}
          >
            <X size={17} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Toast;
