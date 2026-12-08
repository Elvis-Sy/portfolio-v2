/**
 * ES monogram: the bars of the E flow into the S. Stroke follows `currentColor`.
 * Decorative: the surrounding element provides the accessible name.
 */
const Logo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 560 348"
    className={className}
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeWidth={66}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M33 33H527M33 174H225M527 127H365A47 47 0 0 0 365 221H480A47 47 0 0 1 480 315H33" />
  </svg>
)

export default Logo
