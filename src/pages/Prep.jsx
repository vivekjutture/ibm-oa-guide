import { useState } from "react";
import { motion } from "motion/react";
import data from "../data/data.json";
import { useSaved } from "../lib/useSaved.js";
import Icon from "../lib/Icon.jsx";
import PageHead from "../components/PageHead.jsx";
import Section, { PageBody } from "../components/Section.jsx";
import TickItem from "../components/TickItem.jsx";

export default function Prep() {
  const { prep } = data;
  const [open, setOpen] = useState(prep.tabs[0].id);
  const [ticks, saveTicks] = useSaved("ibm-oa-ticks", []);

  const tab = prep.tabs.find((t) => t.id === open);
  const items = tab.groups.flatMap((group) => group.items);
  const done = items.filter((item) => ticks.includes(item.id)).length;

  const toggle = (id) =>
    saveTicks(
      ticks.includes(id) ? ticks.filter((t) => t !== id) : [...ticks, id],
    );

  return (
    <>
      <PageHead icon="tree" title={prep.title} lede={prep.lede} />

      <PageBody>
        <Section title={prep.languageHeading}>
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {prep.language.map((point) => (
              <li
                key={point.title}
                className="panel grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 md:grid-cols-1 md:content-start md:justify-items-center md:text-center"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-accent text-on-accent lg:size-18">
                  <Icon name={point.icon} className="size-8 lg:size-10" />
                </span>
                <div>
                  <h3 className="text-xl leading-snug font-bold">
                    {point.title}
                  </h3>
                  <p className="mt-1">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={prep.listHeading}>
          <div className="grid gap-6">
            <div
              className="flex w-fit rounded-full bg-soft p-1.5 md:mx-auto"
              role="group"
              aria-label="Choose what to practise"
            >
              {prep.tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={t.id === open}
                  onClick={() => setOpen(t.id)}
                  className="relative min-h-12 rounded-full px-[clamp(1rem,5vw,2rem)] font-bold whitespace-nowrap aria-pressed:text-on-accent"
                >
                  {t.id === open && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>

            <div className="md:text-center">
              <p aria-live="polite" className="text-xl font-bold">
                {done === items.length
                  ? `All ${items.length} done. Main character energy.`
                  : `${done} of ${items.length} done`}
              </p>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-soft lg:h-4">
                <motion.div
                  className="h-full rounded-full bg-accent"
                  initial={false}
                  animate={{ width: `${(done / items.length) * 100}%` }}
                />
              </div>
              <p className="mt-3 text-[0.95rem] md:text-balance">
                {tab.note} {prep.savedNote}
              </p>
            </div>

            <motion.div
              key={tab.id}
              className="grid gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-4"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {tab.groups.map((group) => (
                <section key={group.title} className="panel xl:p-6">
                  <h3 className="heading mb-2 text-2xl">{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <TickItem
                        key={item.id}
                        item={item}
                        done={ticks.includes(item.id)}
                        onToggle={() => toggle(item.id)}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </motion.div>
          </div>
        </Section>
      </PageBody>
    </>
  );
}
