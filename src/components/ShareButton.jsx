import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import data from "../data/data.json";
import { copyText } from "../lib/copy.js";
import { shareApps } from "../lib/share.js";
import Icon from "../lib/Icon.jsx";
import AppTiles from "./AppTiles.jsx";
import Popup from "./Popup.jsx";

export default function ShareButton() {
  const { connect, site } = data;
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const url = window.location.origin + import.meta.env.BASE_URL;
  const message = { url, text: site.shareText, title: site.title };

  function openPopup() {
    setCopied(false);
    setOpen(true);
  }

  async function share() {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (!isTouch || !navigator.share) return openPopup();
    try {
      await navigator.share(message);
    } catch (err) {
      if (err.name !== "AbortError") openPopup();
    }
  }

  async function copy() {
    if (!(await copyText(url))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button type="button" className="btn" onClick={share}>
        <Icon name="share" />
        {connect.shareButton}
      </button>

      {open && (
        <Popup title={connect.shareButton} onClose={() => setOpen(false)}>
          <AppTiles
            apps={shareApps(message)}
            onPick={(app) => app.copy && copy()}
          />
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2.5">
            <input
              readOnly
              value={url}
              aria-label="Link to share"
              onFocus={(e) => e.target.select()}
              className="w-full rounded-full border-2 border-field bg-transparent px-4 text-ellipsis"
            />
            <button type="button" className="btn min-w-34 px-5" onClick={copy}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "copied" : "copy"}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.15 }}
                >
                  <Icon name={copied ? "tick" : "copy"} />
                  {copied ? "Copied" : "Copy"}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Popup>
      )}
    </>
  );
}
