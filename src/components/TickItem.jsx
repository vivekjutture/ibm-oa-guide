import Icon from "../lib/Icon.jsx";

export default function TickItem({ item, done, onToggle }) {
  const id = `tick-${item.id}`;
  return (
    <li className="group grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-3">
      <span className="relative mt-2 size-7">
        <input
          id={id}
          type="checkbox"
          checked={done}
          onChange={onToggle}
          className="peer block size-full cursor-pointer appearance-none rounded-lg border-2 border-field bg-bg checked:border-accent checked:bg-accent"
        />
        <Icon
          name="tick"
          className="pointer-events-none absolute inset-1 size-5 scale-0 text-on-accent transition-transform duration-200 ease-snap peer-checked:scale-100"
        />
      </span>
      <label htmlFor={id} className="min-h-11 py-2 wrap-anywhere">
        {/* Ticking swipes a highlighter over the text. */}
        <span className="-ml-1 box-decoration-clone bg-[linear-gradient(var(--spark),var(--spark))] bg-[length:0_86%] bg-[position:0_60%] bg-no-repeat px-1 font-semibold transition-[background-size,color] duration-400 ease-snap group-has-checked:bg-[length:100%_86%] group-has-checked:text-on-spark">
          {item.name}
        </span>
        {item.text && <span className="block">{item.text}</span>}
      </label>
      {item.url && (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.name}`}
          className="-mr-2 grid size-11 place-items-center"
        >
          <Icon name="external" />
        </a>
      )}
    </li>
  );
}
