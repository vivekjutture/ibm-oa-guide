import Icon from "../lib/Icon.jsx";

const ART = "absolute top-1/2 aspect-square h-auto -translate-y-1/2 text-title";

export default function PageHead({ icon, title, lede, big = false, children }) {
  const size = big
    ? "text-[clamp(3.1rem,16vw,5.5rem)] md:text-[clamp(5rem,10.5vw,9rem)]"
    : "text-[clamp(2.6rem,11.5vw,4.5rem)] md:text-[clamp(4.25rem,7.5vw,7rem)]";
  return (
    <div className="relative isolate overflow-hidden bg-(image:--band) text-on-band">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Icon
          name={icon}
          className={`${ART} -right-22 w-60 -rotate-12 opacity-[0.09] md:-right-16 md:w-[30vw] md:max-w-105 md:opacity-[0.13]`}
        />
        <Icon
          name={icon}
          className={`${ART} -left-16 hidden w-[30vw] max-w-105 rotate-12 opacity-[0.13] md:block`}
        />
      </div>

      <div className="wrap py-9 md:py-16 md:text-center lg:py-20">
        <h1
          className={`font-display leading-[0.98] font-bold tracking-[-0.035em] text-title ${size}`}
        >
          {title}
        </h1>
        <p className="mt-4 text-[clamp(1.2rem,2vw,1.6rem)] leading-snug text-balance md:mx-auto md:mt-6 md:max-w-4xl">
          {lede}
        </p>
        {children}
      </div>
    </div>
  );
}
