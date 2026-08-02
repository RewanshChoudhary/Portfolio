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
    <div className="group relative pb-10 pl-8 last:pb-0">
      <div className="absolute top-2 bottom-0 left-[5px] w-px bg-border group-last:hidden" />
      <div className="absolute top-2 left-0 h-[11px] w-[11px] rounded-full border-2 border-accent bg-bg" />

      <div className="space-y-1">
        <span className="font-mono text-sm text-accent">{date}</span>
        <h3 className="text-lg font-semibold text-text">{title}</h3>
        <p className="text-text-secondary">{subtitle}</p>
        {highlight && (
          <p className="font-mono text-sm text-accent-light">{highlight}</p>
        )}
        {details && details.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {details.map((detail) => (
              <li key={detail} className="text-sm text-text-secondary">
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
