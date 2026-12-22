import { motion } from "motion/react";

export default function ClockBar({ clock }) {
  const share = (clock.usedMinutes / clock.totalMinutes) * 100;
  return (
    <section className="mt-10 md:mt-14">
      <h2 className="heading text-[clamp(1.75rem,6.4vw,2.5rem)] text-inherit lg:text-5xl">
        {clock.heading}
      </h2>
      <div className="mt-5 flex h-[clamp(4.5rem,14vw,7rem)] items-center overflow-hidden rounded-2xl bg-slab text-left text-[clamp(1rem,3.6vw,1.6rem)] font-bold text-on-slab md:mt-7 md:rounded-3xl">
        <motion.div
          className="flex items-center self-stretch overflow-hidden bg-slab-active whitespace-nowrap text-on-slab-active"
          initial={{ width: "0%" }}
          whileInView={{ width: `${share}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.35, ease: [0.6, 0, 0.2, 1] }}
        >
          <span className="w-full px-[0.6em] md:text-center">
            {clock.usedLabel}
          </span>
        </motion.div>
        <span className="flex-1 px-[0.8em] whitespace-nowrap md:text-center">
          {clock.leftLabel}
        </span>
      </div>
      <p className="mt-5 md:mx-auto md:max-w-3xl md:text-lg md:text-balance">
        {clock.text}
      </p>
    </section>
  );
}
