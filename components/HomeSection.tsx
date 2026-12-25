import Link from "next/link";
import projectsData from "@/data/projects.json";
import teamsData from "@/data/teams.json";
import AreaCalculator from "@/components/AreaCalculator";
import Icon from "@/components/Icon";

const services = [
  ["Land Surveying", "Plot boundaries, levels and contour surveys."],
  ["Building Planning", "Naksha, floor plans and elevations for homes and shops."],
  ["Structural Design", "Safe, economical RCC design and drawings."],
];
const questions = ["Do you need a soil test before building?", "How do you fix a plot boundary correctly?", "What should a house estimate include?"];

export default function HomeSection() {
  return <main className="home-page">
    <section className="home-hero">
      <div className="home-hero-picture home-hero-video">
        <video autoPlay loop muted playsInline preload="metadata" poster="https://images.pexels.com/videos/10810481/building-construction-site-construction-work-construction-worker-10810481.jpeg?auto=compress&dpr=1&h=480&w=860" aria-label="Muted demo footage of a construction site">
          <source src="https://videos.pexels.com/video-files/10810481/10810481-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
        <a className="video-source" href="https://www.pexels.com/video/builders-in-construction-site-10810481/" target="_blank" rel="noreferrer">Demo footage · Pexels <span aria-hidden="true">↗</span></a>
        <span>MK&amp;L · SIKAR</span>
      </div>
      <div className="home-hero-panel"><p>MK&amp;L · Sikar</p><h1>We are building a stronger Sikar</h1><p className="home-hero-copy">Civil consultancy for homes, shops and institutions.</p></div>
    </section>

    <div className="content-wrap"><AreaCalculator /></div>

    <section className="heat-section"><div className="heat-visual" aria-hidden="true"><svg viewBox="0 0 520 380" fill="none"><path d="M62 308V145l112-62 112 62v163m0 0V120l116-54v242m0 0V186l70-34v156M34 308h456"/><path d="M92 170h58m-58 38h58m-58 38h58m74-104v166m38-145v145m58-183 81-38m-81 76 81-38m-81 76 81-38m-81 76 81-38m-52-110v166m27-178v178"/><circle cx="409" cy="48" r="24" fill="#FBBB1B" stroke="currentColor" strokeWidth="2"/><path d="M368 46a42 42 0 0 1 20-30" stroke="#FBBB1B" strokeWidth="6" strokeLinecap="round"/></svg><span>DESIGN FOR CLIMATE</span></div><div className="heat-copy"><p className="eyebrow">PLANNING THAT STARTS WITH PLACE</p><h2>Designing for Shekhawati heat from the start</h2><p>Orientation, shade and ventilation decided on paper, before the first brick.</p><Link className="blue-button" href="/services">Discover how <Icon name="arrow" /></Link></div></section>

    <section className="home-work"><div className="content-wrap"><h2>Our work</h2><div className="home-work-grid">{projectsData.projects.slice(0, 3).map((project, index) => <Link className={`work-tile work-tile-${index + 1}`} href="/projects" key={project.id}><div className="work-photo" role="img" aria-label={`${project.category} demo project`}>{project.image && <img src={project.image} alt="" loading="lazy" decoding="async" />}{project.source && <span>View project</span>}</div><div className="work-caption"><span>{project.category}</span><h3>{project.name} <Icon name="arrow" /></h3><span>{project.location}</span></div></Link>)}</div></div></section>

    <section className="home-services"><div className="content-wrap"><h2>What we do</h2><div className="home-services-grid">{services.map(([name, description], index) => <article className="service-card" key={name}><span className="service-index">0{index + 1}</span><h3>{name}</h3><p>{description}</p><Link href="/services" aria-label={`Learn about ${name}`}><Icon name="arrow" /></Link></article>)}</div></div></section>

    <section className="home-people"><div className="content-wrap"><h2>Our people</h2><div className="people-grid">{teamsData.members.map((member, index) => <article className="person-card" key={member.id}><div className={`person-portrait person-portrait-${index + 1}`}><svg viewBox="0 0 300 250" fill="none" aria-hidden="true"><path d="M40 220c8-55 46-83 110-83s102 28 110 83"/><circle cx="150" cy="82" r="45"/><path d="M104 80c4-35 19-53 46-53s42 18 46 53"/></svg><span>Portrait</span></div><h3>{member.name}</h3><p className="person-role">{member.role}</p><p>{member.bio}</p></article>)}</div></div></section>

    <section className="home-questions"><div className="content-wrap"><h2>Questions we help answer</h2><div className="question-grid">{questions.map((question, index) => <Link href="/contact" className={`question-card question-card-${index + 1}`} key={question}><div className="question-visual"><svg viewBox="0 0 300 170" fill="none" aria-hidden="true">{index === 0 ? <><path d="M56 136h188M75 136V85l75-43 75 43v51M97 91h32v45m42-45h32v45"/><path d="M42 63c17-20 32-25 51-25m114 0c22 0 39 9 52 25"/></> : index === 1 ? <><path d="M50 130 150 42l100 88M71 130h158M87 105h126M110 82h80"/><path d="M150 42v88m-69-61 138 61m-138 0 138-61"/></> : <><path d="M72 133V54h156v79M54 133h192M93 81h114m-114 26h74"/><circle cx="193" cy="112" r="32"/><path d="m216 135 27 27"/></>}</svg><span>{["Foundation", "Survey", "Budget"][index]}</span></div><h3>{question}<Icon name="arrow" /></h3></Link>)}</div></div></section>

    <section className="home-cta"><div className="content-wrap"><p>MK&amp;L · SIKAR, RAJASTHAN</p><h2>Planning to build? Talk to us first.</h2><Link className="gold-button" href="/contact">Book a site visit <Icon name="arrow" /></Link></div></section>

    <section className="testimonials"><div className="content-wrap"><h2>What clients say</h2><div className="testimonial-grid">{[1, 2, 3].map((item) => <figure key={item}><span className="quote-mark">“</span><blockquote>[CLIENT’S OWN WORDS]</blockquote><figcaption>[CLIENT NAME · PROJECT]</figcaption></figure>)}</div></div></section>
  </main>;
}
