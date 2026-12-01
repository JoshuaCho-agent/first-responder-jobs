import { EntryCard, PageIntro } from "../../components/ui";
import { resources } from "../../lib/data";

export const metadata = { title: "Official Resources" };

export default function Resources() {
  return <>
    <PageIntro label="Agency directory" title="Official resources">Go directly to hiring agencies and training providers for requirements, recruitment updates and next steps.</PageIntro>
    <div className="wrap section board">
      {(["Recruitment", "Training"] as const).map(kind => <section key={kind} aria-labelledby={kind}>
        <div className="section-heading"><h2 id={kind}>{kind === "Training" ? "Training programs" : "Recruitment resources"}</h2></div>
        <div className="entry-grid">{resources.filter(entry => entry.kind === kind).map(entry => <EntryCard key={entry.id} entry={entry} />)}</div>
      </section>)}
    </div>
  </>;
}
