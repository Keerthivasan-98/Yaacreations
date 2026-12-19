/** Pure-CSS infinite ticker. Items are duplicated for a seamless loop; pauses on hover. */
export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className={`mq ${reverse ? "is-reverse" : ""}`} aria-hidden="true">
      <div className="mq-track">
        {loop.map((item, i) => (
          <span className="mq-item" key={`${item}-${i}`}>
            <i className="mq-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
