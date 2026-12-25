import Link from "next/link";
import teamsData from "@/data/teams.json";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";

const values = [["Accuracy", "Measured first, drawn second."], ["Transparency", "Clear estimates and scope."], ["Safety", "Structure comes before style."]];

export default function AboutSection() {
  return <main>
    <PageHero eyebrow="About MK&L" title="Local knowledge. Engineering discipline." description="We help families, businesses and builders in Sikar plan with clarity before money is spent." />
    <section className="page-section values-section"><h2>What we stand for</h2><div className="values-grid">{values.map(([name, line], i) => <article className="card value-card" key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{line}</p><Icon name="arrow" /></article>)}</div></section>
    <section className="page-section team-section"><h2>Our team</h2><div className="team-grid">{teamsData.members.slice(0, 3).map((member, index) => <article className="team-card" key={member.id}><div className={`team-portrait person-portrait-${index + 1}`}><svg viewBox="0 0 360 360" fill="none" aria-hidden="true"><circle cx="180" cy="122" r="62"/><path d="M64 340c10-91 49-137 116-137s106 46 116 137"/><path d="M119 118c2-48 22-72 61-72s59 24 61 72"/></svg><span className="portrait-label">Team photo</span></div><div className="team-card-copy"><p className="role">{member.role}</p><h3>{member.name}</h3><p>{member.bio}</p></div></article>)}</div></section>
    <section className="cta-section"><h2>Planning to build? Talk to us first.</h2><Link className="gold-button" href="/contact">Book a site visit <Icon name="arrow" /></Link></section>
  </main>;
}
