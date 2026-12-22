import { useState } from "react";
import data from "../data/data.json";
import { copyText } from "../lib/copy.js";
import Icon from "../lib/Icon.jsx";
import ContactForm from "../components/ContactForm.jsx";
import PageHead from "../components/PageHead.jsx";
import { PageBody } from "../components/Section.jsx";
import ShareButton from "../components/ShareButton.jsx";

const tidy = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const ROW =
  "group grid w-full grid-cols-[2rem_minmax(0,1fr)] items-center gap-4 border-t border-line py-3.5 text-left";

function Row({ icon, title, text, ...link }) {
  const Tag = link.href ? "a" : "button";
  return (
    <li>
      <Tag className={ROW} {...link}>
        <Icon name={icon} className="size-8 text-accent-line" />
        <span className="wrap-anywhere">
          <b className="block group-hover:underline">{title}</b>
          {text}
        </span>
      </Tag>
    </li>
  );
}

export default function Connect() {
  const { connect, profile } = data;
  const [copied, setCopied] = useState(false);
  const newTab = { target: "_blank", rel: "noopener noreferrer" };

  async function copyEmail() {
    if (!(await copyText(profile.email))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <PageHead icon="chat" title={connect.title} lede={connect.lede} />

      <PageBody>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
          <div className="panel">
            <ContactForm />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-6">
            <section className="panel">
              <h2 className="heading mb-4 text-3xl">{connect.linksHeading}</h2>
              <ul>
                {profile.email && (
                  <Row
                    icon={copied ? "tick" : "copy"}
                    title={copied ? "Email copied" : "Copy email"}
                    text={profile.email}
                    type="button"
                    onClick={copyEmail}
                  />
                )}
                {profile.linkedin && (
                  <Row
                    icon="linkedin"
                    title="LinkedIn"
                    text={tidy(profile.linkedin)}
                    href={profile.linkedin}
                    {...newTab}
                  />
                )}
                {profile.website && (
                  <Row
                    icon="website"
                    title="Website"
                    text={tidy(profile.website)}
                    href={profile.website}
                    {...newTab}
                  />
                )}
              </ul>
            </section>

            <section className="panel flex flex-col items-start gap-5">
              <h2 className="heading text-3xl">{connect.shareHeading}</h2>
              <ShareButton />
            </section>
          </div>
        </div>
      </PageBody>
    </>
  );
}
