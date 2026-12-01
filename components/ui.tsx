import Link from "next/link";
import { Activity, CalendarDays, ExternalLink, Flame, Headset, HeartPulse, MapPin, ShieldPlus, Trees } from "lucide-react";
import { formatDeadline, type Job, type Resource, type Role } from "../lib/data";

export const roleIcons = { EMT: HeartPulse, Firefighter: Flame, Paramedic: Activity, "Wildland Firefighter": Trees, Dispatcher: Headset } satisfies Record<Role, typeof Flame>;
export const roleDescriptions: Record<Role, string> = {
  EMT: "Emergency medical technician",
  Firefighter: "Fire suppression & rescue",
  Paramedic: "Advanced emergency care",
  "Wildland Firefighter": "Wildfire response",
  Dispatcher: "Emergency communications",
};

export function Brand() {
  return <Link href="/" className="brand"><span className="mark"><ShieldPlus size={22} aria-hidden="true" /></span><span>First Responder <strong>Jobs</strong></span></Link>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return <section className="page-intro"><div className="wrap"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{children}</p></div></section>;
}

export function EntryCard({ entry }: { entry: Job | Resource }) {
  const isResource = "kind" in entry;
  const Icon = roleIcons[entry.roles[0]];
  return <article className="card entry">
    <div className="flex items-center justify-between gap-3"><span className="icon-tile"><Icon size={21} aria-hidden="true" /></span><span className="tag">{isResource ? entry.kind === "Training" ? "Training resource" : "Recruitment resource" : "Agency posting"}</span></div>
    <h3>{entry.title}</h3>
    <p className="agency">{entry.agency}</p>
    <p className="location"><MapPin size={16} aria-hidden="true" />{entry.location}</p>
    <p className="entry-description">{entry.description}</p>
    {!isResource && <p className="deadline"><CalendarDays size={16} aria-hidden="true" />{entry.deadline ? <>Closes <time dateTime={entry.deadline}>{formatDeadline(entry.deadline)}</time></> : "Continuous filing per agency"}</p>}
    <a className="entry-link" href={entry.url} aria-label={`${isResource ? "Visit official resource" : "View posting and apply"} for ${entry.title}, ${entry.agency}`}>{isResource ? "Visit official resource" : "View posting and apply"}<ExternalLink size={16} aria-hidden="true" /></a>
  </article>;
}
