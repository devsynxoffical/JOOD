/**
 * Infinite scrolling marquee strip.
 * props: items: [{ text }], className, reversed
 */
export default function Marquee({ items = [], className = '', dark = false }) {
  const doubled = [...items, ...items];
  return (
    <div className={`relative overflow-hidden py-5 ${dark ? 'bg-[#F1F5F9] border-y border-[#B8862B]/20' : 'bg-[#B8862B]/10 border-y border-[#B8862B]/20'} ${className}`}>
      <div className="marquee-track items-center">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`mx-8 flex items-center gap-8 text-sm md:text-base tracking-[0.25em] uppercase font-bold whitespace-nowrap ${
              dark ? 'text-[#B8862B]' : 'text-[#0B1F3A]/85'
            }`}
          >
            {item.text}
            <svg className="w-3 h-3 text-[#B8862B]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
