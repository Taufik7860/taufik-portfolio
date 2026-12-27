import {
  BarChart3,
  Brain,
  Cloud,
  Cpu,
  Database,
  Monitor,
  Wrench,
  Code2,
  type LucideIcon,
} from "lucide-react";

type Skill = { label: string; icon: LucideIcon };

const skills: Skill[] = [
  { label: "Python", icon: Code2 },
  { label: "SQL", icon: Database },
  { label: "Machine Learning", icon: Brain },
  { label: "Deep Learning", icon: Cpu },
  { label: "Data Analytics", icon: BarChart3 },
  { label: "Cloud & Firebase", icon: Cloud },
  { label: "Computer Vision", icon: Monitor },
  { label: "Git & GitHub", icon: Wrench },
];

function TickerGroup({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="st-group" aria-hidden={ariaHidden || undefined}>
      {skills.map(({ label, icon: Icon }) => (
        <span className="st-item" key={label}>
          <Icon className="st-icon" aria-hidden="true" size={18} strokeWidth={1.6} />
          <span className="st-label">{label}</span>
          <span className="st-dot" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function SkillsTicker() {
  return (
    <div className="st-root" aria-label="Skills">
      <div className="st-track">
        <TickerGroup />
        <TickerGroup ariaHidden />
      </div>
    </div>
  );
}