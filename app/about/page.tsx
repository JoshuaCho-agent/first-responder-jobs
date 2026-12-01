import Link from "next/link";
import { PageIntro } from "../../components/ui";

export const metadata = { title: "About" };

export default function About() {
  return <>
    <PageIntro label="About this site" title="First Responder Jobs">A starting point for aspiring first responders in Los Angeles and across Southern California.</PageIntro>
    <div className="wrap section about">
      <section><h2>What you can find</h2><p>Browse EMT, firefighter, paramedic, wildland firefighter and dispatcher opportunities. Use the recruitment calendar for published filing dates and the resource directory to find official hiring and training information.</p></section>
      <section><h2>How postings are sourced</h2><p>Postings and dates come from employer bulletins. Recruitment and training resources link to agency pages. Agencies can change deadlines or close filing early, so check the original bulletin before applying.</p></section>
      <section><h2>Site coverage</h2><p>First Responder Jobs is an independent directory with manually curated coverage. Automated updates are planned. You can browse without an account and apply through the employer’s portal.</p></section>
      <Link className="button button-red" href="/jobs">Browse the job board</Link>
    </div>
  </>;
}
