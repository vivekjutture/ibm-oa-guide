export function PageBody({ children }) {
  return (
    <div className="wrap flex-1 space-y-16 py-12 md:space-y-20 md:py-16 lg:space-y-28 lg:py-24">
      {children}
    </div>
  );
}

export default function Section({ title, text, children }) {
  return (
    <section>
      <div className="mb-6 md:mb-10 md:text-center">
        <h2 className="heading text-[clamp(1.75rem,6.4vw,2.5rem)] lg:text-5xl">
          {title}
        </h2>
        {text && (
          <p className="mt-3 md:mx-auto md:max-w-3xl md:text-lg md:text-balance">
            {text}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
