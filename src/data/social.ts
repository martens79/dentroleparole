export type SocialProfile = {
  id: "instagram" | "tiktok";
  label: string;
  handle: string;
  url: string;
};

// Unica fonte per i profili social: sezione Contatti e footer leggono da qui.
export const socialProfiles: SocialProfile[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@donatellatamburini82.editor",
    url: "https://www.instagram.com/donatellatamburini82.editor/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@donybooks82",
    url: "https://www.tiktok.com/@donybooks82",
  },
];
