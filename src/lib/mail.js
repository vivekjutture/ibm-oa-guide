const SERVICES = [
  {
    id: "gmail",
    label: "Gmail",
    site: "https://mail.google.com/",
    web: ({ t, s, b }) =>
      `https://mail.google.com/mail/?view=cm&fs=1&to=${t}&su=${s}&body=${b}`,
    ios: ({ t, s, b }) => `googlegmail://co?to=${t}&subject=${s}&body=${b}`,
    android: "com.google.android.gm",
  },
  {
    id: "outlook",
    label: "Outlook",
    site: "https://outlook.live.com/mail/",
    web: ({ t, s, b }) =>
      `https://outlook.live.com/mail/0/deeplink/compose?to=${t}&subject=${s}&body=${b}`,
    ios: ({ t, s, b }) => `ms-outlook://compose?to=${t}&subject=${s}&body=${b}`,
    android: "com.microsoft.office.outlook",
  },
  {
    id: "yahoo",
    label: "Yahoo",
    site: "https://mail.yahoo.com/",
    web: ({ t, s, b }) =>
      `https://compose.mail.yahoo.com/?to=${t}&subject=${s}&body=${b}`,
    ios: ({ t, s, b }) => `ymail://mail/compose?to=${t}&subject=${s}&body=${b}`,
    android: "com.yahoo.mobile.client.android.mail",
  },
];

function device() {
  const { userAgent, platform, maxTouchPoints } = navigator;
  if (/Android/.test(userAgent)) return "android";
  if (
    /iPhone|iPad|iPod/.test(userAgent) ||
    (/Mac/.test(platform) && maxTouchPoints > 1)
  )
    return "ios";
  return "laptop";
}

export function mailServices({ to, subject, message }) {
  const on = device();
  const text = {
    t: encodeURIComponent(to),
    s: encodeURIComponent(subject),
    b: encodeURIComponent(message.replace(/\r?\n/g, "\r\n")),
  };
  const mailto = `${to}?subject=${text.s}&body=${text.b}`;
  const fits = (link, limit) => (link.length <= limit ? link : null);

  const services = SERVICES.map(({ id, label, site, web, ios, android }) => {
    const link = {
      laptop: () => web(text),
      ios: () => ios(text),
      android: () =>
        `intent:${mailto}#Intent;scheme=mailto;package=${android};S.browser_fallback_url=${encodeURIComponent(site)};end`,
    }[on]();
    return {
      id,
      label,
      site,
      link: fits(link, on === "laptop" ? 6000 : 12000),
    };
  });

  return [
    ...services,
    {
      id: "app",
      label: "Mail app",
      link: fits(`mailto:${mailto}`, on === "laptop" ? 1900 : 12000),
    },
  ];
}
