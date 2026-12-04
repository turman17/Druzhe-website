/** The app's brand mark (extension/static/img/mark.svg): teal tile, cursor and companion dot. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill="#0F766E" />
      <path d="M9 7.5 23.5 15.6l-6.4 1.45L13.7 24 9 7.5Z" fill="#fff" stroke="#fff" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="3" fill="#fff" />
    </svg>
  );
}
