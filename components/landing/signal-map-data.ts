const svg = (slug: string) => `https://cdn.svglogos.dev/logos/${slug}.svg`;
const favicon = (domain: string) => `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

export interface MapNode {
  label: string;
  iconSrc: string;
  fallbackSrc: string;
  value: string;
  y: number;
  invertInDark?: boolean;
}

export const signalMap = {
  sourcesLabel: "Visits",
  destinationsLabel: "Payments",
  sourcesNote: "48,210 visitors this month",
  destinationsNote: "$12,940 attributed",
  sources: [
    { label: "x.com", iconSrc: svg("x"), fallbackSrc: favicon("x.com"), value: "9,812", y: 50, invertInDark: true },
    { label: "google", iconSrc: svg("google-icon"), fallbackSrc: favicon("google.com"), value: "18,402", y: 114 },
    { label: "youtube", iconSrc: svg("youtube-icon"), fallbackSrc: favicon("youtube.com"), value: "4,106", y: 178 },
    {
      label: "hacker news",
      iconSrc: favicon("news.ycombinator.com"),
      fallbackSrc: favicon("ycombinator.com"),
      value: "6,230",
      y: 242,
    },
    { label: "reddit", iconSrc: svg("reddit-icon"), fallbackSrc: favicon("reddit.com"), value: "3,018", y: 306 },
    {
      label: "chatgpt",
      iconSrc: svg("openai-icon"),
      fallbackSrc: favicon("chatgpt.com"),
      value: "1,890",
      y: 370,
      invertInDark: true,
    },
  ] satisfies MapNode[],
  destinations: [
    { label: "Stripe", iconSrc: favicon("stripe.com"), fallbackSrc: favicon("stripe.com"), value: "$7,410", y: 75 },
    { label: "Polar", iconSrc: favicon("polar.sh"), fallbackSrc: favicon("polar.sh"), value: "$2,880", y: 165 },
    {
      label: "Lemon Squeezy",
      iconSrc: favicon("lemonsqueezy.com"),
      fallbackSrc: favicon("lemonsqueezy.com"),
      value: "$1,760",
      y: 255,
    },
    { label: "Paddle", iconSrc: favicon("paddle.com"), fallbackSrc: favicon("paddle.com"), value: "$890", y: 345 },
  ] satisfies MapNode[],
};
