import { useEffect, useId, useRef } from "react";
import Icon from "../lib/Icon.jsx";

export default function Popup({ title, onClose, children }) {
  const dialog = useRef(null);
  const id = useId();

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const close = () => dialog.current.close();

  return (
    <dialog
      ref={dialog}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-3xl bg-popup text-ink motion-safe:animate-[popup_0.25s_var(--ease-snap)]"
      aria-labelledby={id}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className="grid gap-6 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 id={id} className="heading text-2xl">
            {title}
          </h2>
          <button
            type="button"
            className="-m-2.5 grid size-12 place-items-center"
            aria-label="Close"
            onClick={close}
          >
            <Icon name="cross" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
