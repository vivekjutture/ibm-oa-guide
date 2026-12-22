import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import data from "./data/data.json";
import { routes } from "./routes.js";
import Header from "./components/Header.jsx";
import NextPage from "./components/NextPage.jsx";
import Home from "./pages/Home.jsx";
import Test from "./pages/Test.jsx";
import Prep from "./pages/Prep.jsx";
import TestDay from "./pages/TestDay.jsx";
import Connect from "./pages/Connect.jsx";

const VIEWS = {
  home: Home,
  test: Test,
  prep: Prep,
  testday: TestDay,
  connect: Connect,
};


const slide = {
  enter: ({ dir }) => ({ x: dir > 0 ? "100%" : "-100%", zIndex: 2 }),
  center: { x: 0, zIndex: 2 },
  exit: ({ dir, scrolled }) => ({
    x: dir > 0 ? "-25%" : "25%",
    y: -scrolled,
    zIndex: 1,
    transition: {
      x: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      y: { duration: 0 },
      zIndex: { duration: 0 },
    },
  }),
};

export default function App() {
  const { site } = data;
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, "") || "/"; 
  const index = routes.findIndex((page) => page.path === path);
  const page = routes[index];

  const [trail, setTrail] = useState([index, index]);
  if (index !== -1 && trail[1] !== index) setTrail([trail[1], index]);
  const dir = trail[1] >= trail[0] ? 1 : -1;
  const scrolled = useMemo(() => window.scrollY, [location.pathname]);
  const custom = { dir, scrolled };

  const main = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    if (!page) return;
    document.title =
      page.id === "home" ? site.title : `${page.label} | ${site.title}`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, [page, site.title]);

  if (!page) return <Navigate to="/" replace />;
  if (path !== location.pathname) return <Navigate to={path} replace />;

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Header current={page} />
      {/* All pages share one grid cell, so they can slide over each other. */}
      <div className="grid overflow-x-hidden supports-[overflow:clip]:overflow-x-clip">
        <AnimatePresence initial={false} custom={custom}>
          <motion.main
            key={page.id}
            ref={main}
            tabIndex={-1}
            className={`p-${page.id} relative isolate col-start-1 row-start-1 flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col bg-bg pb-[calc(4.25rem+env(safe-area-inset-bottom))] transition-colors duration-300 outline-none lg:min-h-[calc(100dvh-4.5rem)] lg:pb-0`}
            custom={custom}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <Routes location={location}>
              {routes.map((p) => {
                const View = VIEWS[p.id];
                return <Route key={p.id} path={p.path} element={<View />} />;
              })}
            </Routes>
            {routes[index + 1] && <NextPage page={routes[index + 1]} />}
          </motion.main>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
