import { useEffect, useRef, useState } from "react";
import data from "../data/data.json";
import { copyText } from "../lib/copy.js";
import { mailServices } from "../lib/mail.js";
import Icon from "../lib/Icon.jsx";
import AppTiles from "./AppTiles.jsx";
import Popup from "./Popup.jsx";

function CopyRow({ label, text }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <p>
        <b className="block">{label}</b>
        <span className="block truncate">{text}</span>
      </p>
      <button
        type="button"
        className="btn btn-line min-w-26 px-5"
        onClick={async () => setCopied(await copyText(text))}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default function MailPopup({ subject, message, onClose }) {
  const to = data.profile.email;
  const [failed, setFailed] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function pick(service) {
    clearTimeout(timer.current);
    setFailed(null);
    if (!service.link) return setFailed(service);
    if (service.link.startsWith("https:")) return;

    timer.current = setTimeout(() => {
      if (!document.hidden && document.hasFocus()) setFailed(service);
    }, 2000);
  }

  return (
    <Popup title="Send with" onClose={onClose}>
      <AppTiles apps={mailServices({ to, subject, message })} onPick={pick} />

      <div role="status" className="empty:hidden">
        {failed && (
          <div className="grid gap-3" key={failed.id}>
            <p>
              {failed.link
                ? `${failed.label} didn't open?`
                : "Your message is long."}{" "}
              Copy these two and paste them into a new email.
            </p>
            <CopyRow label="To" text={to} />
            <CopyRow label="Message" text={message} />
            {failed.site && (
              <a
                className="btn"
                href={failed.site}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="external" />
                Open {failed.label}
              </a>
            )}
          </div>
        )}
      </div>
    </Popup>
  );
}
