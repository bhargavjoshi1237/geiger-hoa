import {
  Building2,
  CalendarClock,
  FileText,
  Gavel,
  Globe,
  Landmark,
  Megaphone,
  PencilRuler,
  Receipt,
  UserRound,
  UsersRound,
  Vote,
} from "lucide-react";
import { PLANNED_MODULES } from "../utils";

const MODULE_ICONS = {
  association: Building2,
  owners: UsersRound,
  dues: Receipt,
  funds: Landmark,
  "owner-portal": UserRound,
  "board-portal": Gavel,
  announcements: Megaphone,
  records: Globe,
  violations: FileText,
  architectural: PencilRuler,
  voting: Vote,
  minutes: CalendarClock,
};

// Grid of planned modules, each labelled Planned; shared by the overview screen and the public page.
export function PlannedModules({ className = "" }) {
  return <ul className={`grid gap-3 sm:grid-cols-2 xl:grid-cols-3 ${className}`}>
    {PLANNED_MODULES.map(({ key, title, description }) => {
      const Icon = MODULE_ICONS[key];
      return <li key={key} className="flex gap-3 rounded-lg border border-border bg-surface-card p-4">
        {Icon ? <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" /> : null}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-tertiary">Planned</span>
          </div>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
      </li>;
    })}
  </ul>;
}
