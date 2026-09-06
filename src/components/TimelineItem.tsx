interface TimelineItemProps {
  date: string;
  title: string;
  subtitle: string;
  details?: string[];
  highlight?: string;
}

export default function TimelineItem({
  date,
  title,
  subtitle,
  details,
  highlight,
}: TimelineItemProps) {
  return (
    <article className="timeline-item">
      <time>{date}</time>
      <h3>{title}</h3>
      <p>{subtitle}</p>
      {highlight && <p className="highlight">{highlight}</p>}
      {details && details.length > 0 && (
        <ul>
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
