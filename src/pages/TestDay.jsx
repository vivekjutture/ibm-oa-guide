import { useState } from "react";
import { motion } from "motion/react";
import data from "../data/data.json";
import Icon from "../lib/Icon.jsx";
import PageHead from "../components/PageHead.jsx";
import { PageBody } from "../components/Section.jsx";

function Flags({ title, icon, colour, items }) {
  return (
    <section className="panel">
      <h2
        className={`heading mb-4 text-[clamp(1.75rem,6.4vw,2.5rem)] ${colour}`}
      >
        {title}
      </h2>
      <ul className="grid gap-4 lg:text-lg">
        {items.map((item) => (
          <li
            key={item.text}
            className="grid grid-cols-[1.6rem_minmax(0,1fr)] gap-3.5"
          >
            <Icon name={icon} className={`size-6.5 ${colour}`} />
            <p>
              {item.text}{" "}
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  {item.source}
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function TestDay() {
  const { testday } = data;
  const [active, setActive] = useState(0);
  const step = testday.plan[active];
  const start = testday.plan
    .slice(0, active)
    .reduce((sum, s) => sum + s.minutes, 0);

  return (
    <>
      <PageHead icon="timer" title={testday.title} lede={testday.lede}>
        <section className="mt-9 md:mt-12" aria-label="Time plan">
          <div className="flex h-[clamp(4.5rem,14vw,7rem)] gap-1 md:gap-2">
            {testday.plan.map((s, i) => (
              <button
                key={s.title}
                type="button"
                style={{ flexGrow: s.minutes }}
                aria-pressed={i === active}
                aria-label={`${s.title}, ${s.minutes} minutes`}
                onClick={() => setActive(i)}
                className="relative min-w-11 basis-0 rounded-2xl bg-slab text-[clamp(1.15rem,4vw,2rem)] font-bold text-on-slab aria-pressed:text-on-slab-active"
              >
                {i === active && (
                  <motion.span
                    layoutId="plan-pill"
                    className="absolute inset-0 rounded-2xl bg-slab-active"
                  />
                )}
                <span className="relative">{s.minutes}</span>
              </button>
            ))}
          </div>
          <motion.div
            key={active}
            aria-live="polite"
            className="mt-6 min-h-38 md:mt-8 md:min-h-32"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="heading text-[clamp(1.75rem,6.4vw,2.5rem)] text-inherit lg:text-5xl">
              {step.title}
            </h2>
            <p className="mt-1.5 mb-2 font-bold">
              Minute {start} to {start + step.minutes}
            </p>
            <p className="md:mx-auto md:max-w-3xl md:text-lg">{step.text}</p>
          </motion.div>
        </section>
      </PageHead>

      <PageBody>
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          <Flags
            title={testday.greenHeading}
            icon="tick"
            colour="text-good"
            items={testday.green.map((text) => ({ text }))}
          />
          <Flags
            title={testday.redHeading}
            icon="cross"
            colour="text-bad"
            items={testday.red}
          />
        </div>
      </PageBody>
    </>
  );
}
