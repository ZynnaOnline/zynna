import { useEffect } from "react";
import { createPortal } from "react-dom";
import Form from "./Form";

export default function EnquiryModal({ onClose }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.documentElement.style.overflow = prev; };
  }, [onClose]);

  return createPortal(
    <div className="z-modal" role="dialog" aria-modal="true" aria-label="Book a studio visit">
      <div className="z-modal__scrim" onClick={onClose} />
      <div className="z-modal__box">
        <button type="button" className="z-modal__x" onClick={onClose} aria-label="Close">✕</button>
        <Form onDone={onClose} compact />
      </div>
    </div>,
    document.body
  );
}
