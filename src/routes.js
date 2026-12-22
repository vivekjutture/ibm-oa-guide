export const routes = [
  { id: "home", path: "/", label: "Home", icon: "home" },
  {
    id: "test",
    path: "/test",
    label: "The test",
    icon: "exam",
    next: "See what the test has",
  },
  {
    id: "prep",
    path: "/prep",
    label: "Prep",
    icon: "code",
    next: "Start your prep",
  },
  {
    id: "testday",
    path: "/test-day",
    label: "Test day",
    icon: "timer",
    next: "Plan your test day",
  },
  {
    id: "connect",
    path: "/connect",
    label: "Connect",
    icon: "send",
    next: "Still stuck? Ask me",
  },
];
