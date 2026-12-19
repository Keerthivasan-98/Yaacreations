export type Block = { type: string; text: string };

/** Renders heading / paragraph / list-item blocks; consecutive list items share one <ul>. */
export function Prose({ body }: { body: Block[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < body.length; i++) {
    const b = body[i];
    if (b.type === "li") {
      const items: string[] = [];
      while (body[i]?.type === "li") items.push(body[i++].text);
      i--;
      out.push(<ul key={i}>{items.map((t) => <li key={t}>{t}</li>)}</ul>);
    } else if (b.type === "h2") out.push(<h2 key={i}>{b.text}</h2>);
    else if (b.type === "h3") out.push(<h3 key={i}>{b.text}</h3>);
    else out.push(<p key={i}>{b.text}</p>);
  }
  return <div className="prose">{out}</div>;
}
