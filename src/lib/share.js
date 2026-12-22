// Where the guide can be shared on a laptop. Phones use their own share sheet.
export function shareApps({ url, text, title }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  return [
    {
      id: "whatsapp",
      label: "WhatsApp",
      link: `https://wa.me/?text=${t}%20${u}`,
    },
    {
      id: "instagram",
      label: "Instagram",
      link: "https://www.instagram.com/direct/inbox/",
      copy: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      link: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
    {
      id: "telegram",
      label: "Telegram",
      link: `https://t.me/share/url?url=${u}&text=${t}`,
    },
    {
      id: "mail",
      label: "Email",
      link: `mailto:?subject=${encodeURIComponent(title)}&body=${t}%20${u}`,
    },
  ];
}
