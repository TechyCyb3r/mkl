import Icon from "@/components/Icon";

const roles = [["Site Engineer", "Site supervision and quality checks · Sikar · [OPEN / CLOSED]"], ["Draughtsman (AutoCAD)", "Plans and working drawings · Sikar · [OPEN / CLOSED]"], ["Land Surveyor", "Field survey and levelling · Sikar · [OPEN / CLOSED]"]];

export default function CareersSection() {
  return <main>
    <section className="careers-hero"><p>Careers · MK&amp;L</p><h1>Build your career in Sikar</h1></section>
    <section className="page-section careers-roles"><h2>Roles</h2><div className="role-list">{roles.map(([title, description], index) => <a className="role-card" href="#apply" key={title}><span className="service-index">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div><Icon name="arrow" /></a>)}</div></section>
    <section className="application-section" id="apply"><div className="form-section-heading"><p className="eyebrow">Your next step</p><h2>Apply to join the team</h2><p>Tell us about yourself and the role you’d like to grow into. We’ll review your application and reach out.</p></div><form className="application-form" action="/careers" method="get">
      <div className="form-card-heading full-row"><span className="form-card-icon"><Icon name="ruler" /></span><div><h3>Application details</h3><p>Fields marked <span aria-hidden="true">*</span> are required.</p></div></div>
      <label htmlFor="career-name">Name <span className="required-mark">*</span><input id="career-name" name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
      <label htmlFor="career-email">Email address <span className="required-mark">*</span><input id="career-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
      <label htmlFor="career-mobile">Mobile number <span className="required-mark">*</span><input id="career-mobile" name="mobile" type="tel" placeholder="Your phone number" autoComplete="tel" required /></label>
      <label htmlFor="career-role">Role <span className="required-mark">*</span><select id="career-role" name="role" defaultValue="" required><option value="" disabled>Select a role</option>{roles.map(([title]) => <option key={title}>{title}</option>)}</select></label>
      <label className="full-row" htmlFor="career-resume">Resume <span className="optional-mark">PDF or Word document</span><input id="career-resume" name="resume" type="file" accept=".pdf,.doc,.docx" /></label>
      <label className="full-row" htmlFor="career-note">A note about you <span className="optional-mark">Optional</span><textarea id="career-note" name="message" rows={3} placeholder="Relevant experience, skills or anything you’d like us to know…" /></label>
      <div className="form-submit-row full-row"><p>Your details will only be used to review this application.</p><button type="submit">Send application <Icon name="arrow-right" /></button></div>
    </form></section>
  </main>;
}
