/**
 * JOOD Building Contracting logo (full-colour artwork, transparent background).
 * onDark uses the white-and-gold version made for navy backgrounds.
 */
export default function Logo({ className = '', title = 'Jood Building Contracting', onDark = false }) {
  return (
    <img
      src={onDark ? '/images/jood-logo-on-dark.webp' : '/images/jood-logo-full.webp'}
      alt={title}
      width="584"
      height="600"
      className={className}
      draggable="false"
    />
  );
}
