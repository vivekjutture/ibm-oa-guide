import { motion } from "motion/react";
import StepArt from "./StepArt.jsx";

export default function Steps({ items, connected = true, firstColour = 1 }) {
  return (
    <ol
      className="grid gap-7 md:mx-auto md:max-w-2xl lg:max-w-none lg:grid-cols-(--columns) lg:gap-8"
      style={{ "--columns": `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((step, i) => (
        <li
          key={step.title}
          className="grid grid-cols-[clamp(7rem,32vw,12rem)_minmax(0,1fr)] items-center gap-4 md:gap-8 lg:grid-cols-1 lg:content-start lg:gap-5 lg:text-center"
          style={{ "--tile": `var(--step-${((i + firstColour - 1) % 5) + 1})` }}
        >
          <div className="relative lg:mx-auto lg:w-full lg:max-w-88">
            <motion.div
              initial={{ scale: 0.7, rotate: -6 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px" }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
            >
              <StepArt name={step.art} />
            </motion.div>
            {connected && i < items.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-[calc(100%+0.3rem)] left-1/2 h-4.5 w-1 -translate-x-1/2 rounded-full bg-(--tile) lg:top-1/2 lg:left-[calc(100%+0.4rem)] lg:h-1 lg:w-5 lg:translate-x-0"
              />
            )}
          </div>
          <div>
            <h3 className="text-xl leading-snug font-bold">{step.title}</h3>
            {step.text && <p className="mt-1">{step.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
