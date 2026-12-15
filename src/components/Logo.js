/**
 * JOOD Building Contracting logo (full-colour artwork, transparent background).
 * Designed for light backgrounds: on dark areas place it on a white panel.
 */
export default function Logo({ className = '', title = 'Jood Building Contracting' }) {
  return (
    <img
      src="/images/jood-logo-full.webp"
      alt={title}
      width="584"
      height="600"
      className={className}
      draggable="false"
    />
  );
}
