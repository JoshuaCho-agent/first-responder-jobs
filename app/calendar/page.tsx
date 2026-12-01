import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { PageIntro } from "../../components/ui";
import { formatDeadline, jobs } from "../../lib/data";

export const metadata = { title: "Recruitment Calendar" };
const dateInPacific = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", dateStyle: "short" });
const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

const events = jobs.flatMap(job => [
  { job, day: job.opensOn, kind: "Applications open", detail: dateLabel.format(new Date(job.opensOn)) },
  ...(job.deadline ? [{ job, day: dateInPacific.format(new Date(job.deadline)), kind: "Application deadline", detail: formatDeadline(job.deadline) }] : []),
]).sort((a, b) => a.day.localeCompare(b.day));

export default async function Calendar({ searchParams }: { searchParams: Promise<{ month?: string | string[] }> }) {
  const { month } = await searchParams;
  const current = dateInPacific.format(new Date()).slice(0, 7);
  const selected = typeof month === "string" && /^20\d{2}-(0[1-9]|1[0-2])$/.test(month) ? month : current;
  const [year, monthNumber] = selected.split("-").map(Number);
  const relativeMonth = (offset: number) => new Date(Date.UTC(year, monthNumber - 1 + offset, 1)).toISOString().slice(0, 7);
  const items = events.filter(event => event.day.startsWith(selected));
  return <>
    <PageIntro label="Plan ahead" title="Recruitment calendar">Browse employer-published application opens and deadlines. All times are Pacific.</PageIntro>
    <div className="wrap section">
      <section className="card calendar" aria-labelledby="month-heading">
        <div className="month-header"><h2 id="month-heading"><CalendarDays size={23} aria-hidden="true" />{monthLabel.format(new Date(selected + "-01"))}</h2>
          <nav aria-label="Calendar months">
            {year > 2000 || monthNumber > 1 ? <Link href={`/calendar?month=${relativeMonth(-1)}`}>Previous</Link> : null}
            <Link href="/calendar">This month</Link>
            {year < 2099 || monthNumber < 12 ? <Link href={`/calendar?month=${relativeMonth(1)}`}>Next</Link> : null}
          </nav>
        </div>
        {items.length ? <ul className="events">{items.map(({ job, day, kind, detail }) => <li key={job.id + kind}>
          <div><p className="eyebrow">{kind}</p><time dateTime={kind === "Application deadline" ? job.deadline : day}>{detail}</time></div>
          <div><h3><a className="text-link" href={job.url}>{job.title}</a></h3><p>{job.agency} · {job.location}</p></div>
        </li>)}</ul> : <p className="empty">No verified recruitment dates for this month. Agencies may announce dates through their own portals.</p>}
      </section>
      <p className="calendar-note">Check the <Link className="text-link" href="/resources">official resource directory</Link> for continuous recruitment and agency updates.</p>
    </div>
  </>;
}
