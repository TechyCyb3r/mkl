import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";

const details = [["Office", "[OFFICE ADDRESS], Sikar, Rajasthan"], ["Call / WhatsApp", "[PHONE NUMBER]"], ["Email · Hours", "[EMAIL] · [TIMINGS]"]];
const faqs = [["Which documents should I bring?", "Land papers (patta or registry), site plan if any, ID proof and your requirement."], ["When should I call a consultant?", "Before buying material or starting the foundation."], ["What are your fees?", "[FEE DETAILS]"]];

export default function ContactSection() {
  return <main>
    <PageHero eyebrow="Contact" title="Let’s discuss your plot." description="Share a few details and we will call you back." variant="contact" />
    <section className="page-section"><div className="form-section-heading"><p className="eyebrow">Start a conversation</p><h2>Send an enquiry</h2><p>Planning a new build or need help with your plot? Share a few details and our team will get back to you.</p></div><div className="contact-grid">
      <form className="contact-form" action="/contact" method="get">
        <div className="form-card-heading"><span className="form-card-icon"><Icon name="building" /></span><div><h3>Your project</h3><p>Fields marked <span aria-hidden="true">*</span> are required.</p></div></div>
        <div className="form-fields contact-fields">
          <label htmlFor="contact-name">Name <span className="required-mark">*</span><input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
          <label htmlFor="contact-mobile">Mobile number <span className="required-mark">*</span><input id="contact-mobile" name="mobile" type="tel" placeholder="Your phone number" autoComplete="tel" required /></label>
          <label htmlFor="contact-email">Email address <span className="optional-mark">Optional</span><input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
          <label htmlFor="contact-service">Service needed <span className="required-mark">*</span><select id="contact-service" name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Land survey</option><option>Architectural planning</option><option>Construction estimate</option><option>Site supervision</option><option>Other</option></select></label>
          <label className="full-row" htmlFor="contact-message">A few project details <span className="optional-mark">Optional</span><textarea id="contact-message" name="message" rows={3} placeholder="Tell us what you’re planning…" /></label>
        </div>
        <div className="form-submit-row"><p>We’ll use your details to follow up about this enquiry.</p><button type="submit">Send enquiry <Icon name="arrow-right" /></button></div>
      </form>
      <div className="contact-details"><div className="contact-details-main"><p className="eyebrow">Here to help</p><h3>Talk to a local team that knows your project.</h3><p className="contact-details-intro">Reach out directly for a quick question, or send the form and we’ll get in touch.</p>{details.map(([name, value]) => <div className="contact-detail-card" key={name}><span className="contact-detail-dot" aria-hidden="true" /><div><h4>{name}</h4><p>{value}</p></div></div>)}</div><div className="contact-next-steps"><p className="eyebrow">What happens next</p><ol><li><span>01</span><div><h4>We review your enquiry</h4><p>Our local team checks your project details.</p></div></li><li><span>02</span><div><h4>We get in touch</h4><p>We’ll call or email to understand what you need.</p></div></li><li><span>03</span><div><h4>Plan your next step</h4><p>Get clear guidance on how to move forward.</p></div></li></ol></div></div>
    </div></section>
    <section className="faq-section"><h2>Common questions</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
  </main>;
}
