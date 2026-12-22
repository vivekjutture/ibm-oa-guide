import { Link, NavLink } from "react-router";
import { motion } from "motion/react";
import data from "../data/data.json";
import { routes } from "../routes.js";
import Icon from "../lib/Icon.jsx";
import ThemeToggle from "../theme/ThemeToggle.jsx";

const TAB =
  "relative grid h-full content-center justify-items-center gap-0.5 rounded-2xl text-[clamp(0.75rem,3.5vw,0.875rem)] leading-tight font-semibold whitespace-nowrap transition-colors duration-300 lg:grid-flow-col lg:items-center lg:justify-center lg:gap-2 lg:rounded-full lg:text-[1.0625rem]";

export default function Header({ current }) {
  const index = routes.indexOf(current);
  return (
    <header className="relative z-10 bg-bar transition-colors duration-300 lg:sticky lg:top-0">
      <div className="wrap flex min-h-14 items-center justify-between gap-4 lg:grid lg:h-18 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          className="justify-self-start text-lg font-bold whitespace-nowrap"
        >
          {data.site.title}
        </Link>

        <nav
          className="fixed inset-x-0 bottom-0 border-t border-line bg-bar p-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] transition-colors duration-300 lg:static lg:border-0 lg:p-0"
          aria-label="Pages"
        >
          <ul
            className="relative mx-auto grid h-14 max-w-xl lg:w-[min(44rem,58vw)] lg:max-w-none"
            style={{ gridTemplateColumns: `repeat(${routes.length}, 1fr)` }}
          >
            <motion.li
              aria-hidden="true"
              className={`p-${current.id} absolute inset-y-0 left-0 rounded-2xl bg-accent transition-colors duration-500 lg:rounded-full`}
              style={{ width: `${100 / routes.length}%` }}
              initial={false}
              animate={{ x: `${index * 100}%` }}
            />
            {routes.map((page) => (
              <li key={page.id}>
                <NavLink
                  to={page.path}
                  end
                  className={({ isActive }) =>
                    isActive ? `${TAB} p-${page.id} text-on-accent` : TAB
                  }
                >
                  <Icon name={page.icon} className="size-5.5" />
                  {page.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
