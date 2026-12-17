export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  reelUrl?: string;
  paperUrl?: string;
  thumbnail?: string;
  language: "en" | "es";
};

export const posts: Post[] = [
  {
    slug: "control-barrier-functions",
    title: "Control Barrier Functions: keeping robots safe",
    date: "2026-05-20",
    summary:
      "Control Barrier Functions (CBFs) are mathematical tools that guarantee a robotic system never enters an unsafe state — no matter what disturbances it faces. In this post I break down the intuition behind CBFs and why they're so powerful for safety-critical autonomy.",
    tags: ["Control Systems", "Safety", "Robotics"],
    reelUrl: "https://www.instagram.com/reel/YOUR_REEL_ID/",
    paperUrl: "https://arxiv.org/abs/1903.11199",
    thumbnail: "/thumbnails/cbf.jpg",
    language: "en",
  },
  // Agrega más posts aquí siguiendo el mismo formato
];