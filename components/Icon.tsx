import type { ReactNode } from "react";

type IconName = "arrow" | "arrow-right" | "building" | "ruler" | "layers" | "sun" | "check";

const paths: Record<IconName, ReactNode> = {
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  "arrow-right": <><path d="M4 12h15M13 6l6 6-6 6" /></>,
  building: <><path d="M4 21V4.5A1.5 1.5 0 0 1 5.5 3h9A1.5 1.5 0 0 1 16 4.5V21M2 21h20M8 7h1m3 0h1M8 11h1m3 0h1M8 15h1m3 0h1m5-4h1m-1 4h1" /></>,
  ruler: <><path d="m3 17 14-14 4 4L7 21H3v-4Z" /><path d="m14 6 4 4m-7-1 2 2m-5 1 2 2" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  check: <><path d="m5 12 4 4L19 6" /></>,
};

export default function Icon({ name, className }: { name: IconName; className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
