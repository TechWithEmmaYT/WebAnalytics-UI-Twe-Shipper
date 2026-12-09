export interface FeedEvent {
  time: string;
  provider: "stripe" | "polar" | "lemon" | "paddle";
  amount: string;
  source: string;
  country: string;
}

export const liveFeed: FeedEvent[] = [
  { time: "14:02:11", provider: "stripe", amount: "$49.00", source: "x.com/@mirabuilds", country: "DE" },
  { time: "14:01:47", provider: "polar", amount: "$19.00", source: "google · \"invoice tool\"", country: "US" },
  { time: "14:00:02", provider: "stripe", amount: "$290.00", source: "news.ycombinator.com", country: "GB" },
  { time: "13:58:36", provider: "lemon", amount: "$29.00", source: "youtube.com/@shipwithtobi", country: "NG" },
  { time: "13:57:09", provider: "paddle", amount: "$99.00", source: "newsletter · tldr", country: "CA" },
  { time: "13:55:51", provider: "stripe", amount: "$12.00", source: "reddit.com/r/SaaS", country: "IN" },
  { time: "13:54:20", provider: "polar", amount: "$49.00", source: "chatgpt.com", country: "FR" },
  { time: "13:52:44", provider: "stripe", amount: "$149.00", source: "producthunt.com", country: "US" },
];

export const authQuote = {
  quote:
    "We cut our ad budget by 40% in a week. Plumbline showed that two YouTube videos brought more paying users than every ad we ran.",
  name: "Jonas Weber",
  role: "Founder, Invoicely",
  photoSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=96&h=96&fit=crop&crop=faces&q=70",
};

export const authStats = [
  { value: "3,412", label: "Sites tracking" },
  { value: "$41.7M", label: "Revenue attributed" },
  { value: "< 1 KB", label: "Script size" },
];
