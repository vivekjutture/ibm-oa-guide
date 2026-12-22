import Icon from "../lib/Icon.jsx";

const TILE =
  "group grid w-full justify-items-center gap-2 text-xs font-semibold sm:text-sm";

export default function AppTiles({ apps, onPick }) {
  return (
    <ul
      className="grid"
      style={{ gridTemplateColumns: `repeat(${apps.length}, minmax(0, 1fr))` }}
    >
      {apps.map((app) => {
        const inside = (
          <>
            <span
              className={`app-${app.id} grid size-12 place-items-center rounded-full bg-app text-on-app shadow-[inset_0_0_0_1px_var(--app-edge)] transition-transform duration-200 ease-snap group-hover:scale-108 sm:size-15`}
            >
              <Icon name={app.id} className="size-6 sm:size-7" />
            </span>
            {app.label}
          </>
        );
        const newTab = app.link?.startsWith("https:");
        return (
          <li key={app.id}>
            {app.link ? (
              <a
                className={TILE}
                href={app.link}
                target={newTab ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={() => onPick?.(app)}
              >
                {inside}
              </a>
            ) : (
              <button
                type="button"
                className={TILE}
                onClick={() => onPick?.(app)}
              >
                {inside}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
