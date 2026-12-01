import Link from "next/link";
import { BookOpen, CalendarDays, MapPin, Search } from "lucide-react";
import { roleDescriptions, roleIcons } from "../components/ui";
import { roles } from "../lib/data";

export default function Home() {
  return <>
    <section className="hero"><div className="wrap hero-content">
      <p className="eyebrow hero-region"><MapPin size={17} aria-hidden="true" /> Los Angeles & Southern California</p>
      <h1>Find your path in<br className="hidden sm:block" /> <span>public safety.</span></h1>
      <p className="hero-copy">Explore first responder jobs, track application deadlines, and find official recruitment and training resources across Southern California.</p>
      <form action="/jobs" className="hero-search" role="search">
        <Search size={21} aria-hidden="true" />
        <label className="sr-only" htmlFor="hero-query">Search jobs or agencies</label>
        <input id="hero-query" name="q" type="search" placeholder="Search jobs or agencies" />
        <button className="button button-red">Search jobs</button>
      </form>
      <Link href="/calendar" className="hero-calendar"><CalendarDays size={18} aria-hidden="true" /> View recruitment calendar</Link>
    </div></section>
    <section className="wrap section">
      <div className="section-heading"><div><h2>Explore by role</h2><p>Find openings and agency resources for your career path.</p></div><Link className="text-link" href="/jobs">View job board</Link></div>
      <div className="role-grid">{roles.map(role => {
        const Icon = roleIcons[role];
        return <Link key={role} href={`/jobs?${new URLSearchParams({role})}`} className="card role-card"><span className="icon-tile"><Icon size={23} aria-hidden="true" /></span><h3>{role}</h3><p>{roleDescriptions[role]}</p></Link>;
      })}</div>
    </section>
    <section className="resource-band"><div className="wrap section resource-inner">
      <div><p className="eyebrow">Plan your next step</p><h2>Recruitment and training</h2></div>
      <Link className="card shortcut" href="/calendar"><CalendarDays aria-hidden="true" /><div><h3>Recruitment calendar</h3><p>See published filing periods and deadlines.</p></div></Link>
      <Link className="card shortcut" href="/resources"><BookOpen aria-hidden="true" /><div><h3>Official resource directory</h3><p>Explore agency hiring portals and approved training.</p></div></Link>
    </div></section>
  </>;
}
