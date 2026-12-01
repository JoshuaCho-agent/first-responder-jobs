import Link from "next/link";
import { Search } from "lucide-react";
import { EntryCard, PageIntro } from "../../components/ui";
import { jobs, resources, roles } from "../../lib/data";

export const metadata = { title: "Job Board" };

type Query = Record<string, string | string[] | undefined>;
const entries = [...jobs, ...resources];
const locations = [...new Set(entries.map(entry => entry.location))].sort();
const agencies = [...new Set(entries.map(entry => entry.agency))].sort();

export default async function JobBoard({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const value = (key: string) => typeof params[key] === "string" ? params[key] : "";
  const query = value("q").trim().slice(0, 200);
  const role = roles.find(option => option === value("role")) ?? "";
  const location = locations.find(option => option === value("location")) ?? "";
  const agency = agencies.find(option => option === value("agency")) ?? "";
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  const matches = (entry: typeof entries[number]) => {
    const haystack = [entry.title, entry.agency, entry.location, ...entry.roles, entry.description].join(" ").toLowerCase();
    return terms.every(term => haystack.includes(term)) &&
      (!role || entry.roles.includes(role)) &&
      (!location || entry.location === location) &&
      (!agency || entry.agency === agency);
  };
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", dateStyle: "short" }).format(new Date());
  const now = Date.now();
  const postings = jobs.filter(job => job.opensOn <= today && (!job.deadline || Date.parse(job.deadline) >= now) && matches(job));
  const sources = resources.filter(matches);

  return <>
    <PageIntro label="Find opportunities" title="Job board">Search agency postings and find official resources for your next application.</PageIntro>
    <div className="wrap section board">
      <form role="search" action="/jobs" className="card filters">
        <label className="keyword">Keywords<span className="input-with-icon"><Search size={18} aria-hidden="true" /><input maxLength={200} name="q" type="search" defaultValue={query} placeholder="Job title or agency" /></span></label>
        <label>Position<select name="role" defaultValue={role}><option value="">All positions</option>{roles.map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Location<select name="location" defaultValue={location}><option value="">All locations</option>{locations.map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Agency<select name="agency" defaultValue={agency}><option value="">All agencies</option>{agencies.map(item => <option key={item}>{item}</option>)}</select></label>
        <button className="button button-red">Apply filters</button>
        <Link href="/jobs" className="text-link reset">Clear filters</Link>
      </form>
      <section aria-labelledby="postings">
        <div className="section-heading"><div><h2 id="postings">Agency postings</h2><p>{postings.length} {postings.length === 1 ? "posting matches" : "postings match"} your search. Confirm availability with the agency.</p></div></div>
        {postings.length ? <div className="entry-grid">{postings.map(entry => <EntryCard key={entry.id} entry={entry} />)}</div> : <p className="card empty">No verified open postings match your search. Explore the official resources below or clear your filters.</p>}
      </section>
      <section aria-labelledby="sources">
        <div className="section-heading"><div><h2 id="sources">Official resources</h2><p>Agency recruitment pages and training programs.</p></div><Link href="/resources" className="text-link">View directory</Link></div>
        {sources.length ? <div className="entry-grid">{sources.map(entry => <EntryCard key={entry.id} entry={entry} />)}</div> : <p className="card empty">No resources match your filters.</p>}
      </section>
    </div>
  </>;
}
