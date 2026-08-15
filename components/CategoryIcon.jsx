"use client";

const PATHS = {
  phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  laptop: "M3 6h18v10H3zM1 19h22l-2 2H3z",
  headphones: "M4 13v-1a8 8 0 0 1 16 0v1M4 13a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1v-6H4zM20 13a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v-6h1z",
  tv: "M3 5h18v12H3zM8 21h8M12 17v4",
  tablet: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM12 18h.01",
  watch: "M8 6h8l1 3v6l-1 3H8l-1-3V9l1-3zM9 6V3h6v3M9 21v-3h6v3",
  appliance: "M6 2h12v20H6zM6 9h12M9 5.5h.01M9 13v5",
  camera: "M4 8h3l2-2h6l2 2h3v11H4zM12 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
};

export default function CategoryIcon({ id, size = 22, className }) {
  const d = PATHS[id] || PATHS.phone;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d={d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
