interface SkillBadgeProps {
  name: string;
}

export default function SkillBadge({ name }: SkillBadgeProps) {
  return (
    <span className="inline-flex items-center px-1 py-0.5 font-mono text-sm text-accent-light transition-colors hover:text-accent">
      {name}
    </span>
  );
}
