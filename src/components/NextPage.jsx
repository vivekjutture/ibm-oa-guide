import { Link } from "react-router";
import Icon from "../lib/Icon.jsx";

export default function NextPage({ page }) {
  return (
    <Link
      to={page.path}
      className={`p-${page.id} group block bg-accent text-on-accent focus-visible:-outline-offset-6`}
    >
      <span className="wrap flex items-center justify-between gap-4 py-6 text-[clamp(1.3rem,5vw,2rem)] leading-tight font-bold md:justify-center md:py-9">
        {page.next}
        <Icon
          name="next"
          className="size-[1.3em] shrink-0 transition-transform duration-250 ease-snap group-hover:translate-x-2"
        />
      </span>
    </Link>
  );
}
