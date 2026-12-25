import Link from "next/link";
import PageHero from "@/components/PageHero";
import AreaCalculator from "@/components/AreaCalculator";
import Icon from "@/components/Icon";

const services = [["Land Surveying", "Plot boundaries, levels and contour surveys."], ["Building Planning", "Naksha, floor plans and elevations for homes and shops."], ["Structural Design", "Safe, economical RCC design and drawings."], ["Estimation", "Material quantities, BOQ and budget planning."], ["Valuation", "Property valuation reports."], ["Site Supervision", "Quality checks from foundation to finishing."]];
const steps = [["Consult", "Understand your plot, need and budget."], ["Survey", "Measure and study the site."], ["Design", "Plans, structure and estimate."], ["Build", "Supervision until handover."]];
const faqs = [["Which documents should I bring?", "Land papers (patta or registry), site plan if any, ID proof and your requirement."], ["When should I call a consultant?", "Before buying material or starting the foundation."], ["What are your fees?", "[FEE DETAILS]"]];

export default function ServicesSection() {
  return <main>
    <PageHero eyebrow="Services" title="Every drawing your project needs." description="Choose one service or let us manage the whole journey." action={{ label: "Ask for a quote", href: "/contact" }} variant="services" />
    <section className="page-section"><h2>Our services</h2><div className="service-grid">{services.map(([name, description], index) => <article className="service-item" key={name}><span className="service-index">0{index + 1}</span><h3>{name}</h3><p>{description}</p><Icon name="arrow" /></article>)}</div></section>
    <section className="process-section"><h2>How we work</h2><div className="process-grid">{steps.map(([name, description], index) => <article className="process-item" key={name}><span className="service-index">0{index + 1}</span><h3>{name}</h3><p>{description}</p></article>)}</div></section>
    <section className="site-cta"><h2>Planning to build? Talk to us first.</h2><Link className="gold-button" href="/contact">Book a site visit <Icon name="arrow" /></Link></section>
    <section className="calculator-section"><AreaCalculator mode="number" /></section>
    <section className="faq-section"><h2>Common questions</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
  </main>;
}
