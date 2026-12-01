import Link from "next/link";
import type { Metadata } from "next";
import { Brand } from "../components/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "First Responder Jobs | Southern California", template: "%s | First Responder Jobs" },
  description: "Find first responder jobs, application deadlines, and official recruiting and training resources across Los Angeles and Southern California.",
};

const navigation = [
  ["/jobs", "Job Board"],
  ["/calendar", "Recruitment Calendar"],
  ["/resources", "Resources"],
  ["/about", "About"],
];

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header"><div className="wrap header-inner"><Brand /><nav aria-label="Main navigation">{navigation.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}</nav></div></header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer"><div className="wrap footer-inner"><div><Brand /><p>First responder careers in Southern California.</p></div><nav aria-label="Footer navigation">{navigation.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}</nav></div></footer>
  </body></html>;
}
