import Link from "next/link";
import projectsData from "@/data/projects.json";
import type { Project } from "@/data/types";
import PageHero from "@/components/PageHero";
import ProjectGallery from "@/components/ProjectGallery";
import Icon from "@/components/Icon";

export default function ProjectsSection() {
  const projects = projectsData.projects as Project[];
  return <main>
    <PageHero eyebrow="Projects" title="Work that stands up." description="Civil, interior and exterior project concepts for homes and businesses." variant="projects" image={{ url: "https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&w=1800", source: "https://www.pexels.com/photo/exterior-of-a-modern-villa-13752348/" }} />
    <section className="page-section"><h2>Portfolio</h2><ProjectGallery projects={projects} /></section>
    <section className="project-film-section"><div className="project-film-wrap"><div className="project-film-copy"><p className="eyebrow">A LOOK AT THE BUILD PROCESS</p><h2>From the site to the structure</h2><p>Demo footage to set the scene for our civil project concepts.</p></div><div className="project-film-frame"><video autoPlay loop muted playsInline preload="metadata" poster="https://images.pexels.com/photos/10610731/pexels-photo-10610731.jpeg?auto=compress&cs=tinysrgb&w=900" aria-label="Muted demo video of a building construction site"><source src="https://videos.pexels.com/video-files/4430420/4430420-hd_1920_1080_24fps.mp4" type="video/mp4" />Your browser does not support video playback.</video><a href="https://www.pexels.com/video/footage-of-a-building-construction-site-4430420/" target="_blank" rel="noreferrer">Demo footage · Pexels <span aria-hidden="true">↗</span></a></div></div></section>
    <section className="cta-section"><h2>Planning to build? Talk to us first.</h2><Link className="gold-button" href="/contact">Book a site visit <Icon name="arrow" /></Link></section>
    <section className="page-section"><h2>More design references</h2><div className="before-after">{[
      { label: "Exterior reference", url: "https://images.pexels.com/photos/10610731/pexels-photo-10610731.jpeg?auto=compress&cs=tinysrgb&w=1200", source: "https://www.pexels.com/photo/modern-house-facade-10610731/" },
      { label: "Interior reference", url: "https://images.pexels.com/photos/30650072/pexels-photo-30650072/free-photo-of-modern-minimalist-living-room-interior-design.jpeg?auto=compress&cs=tinysrgb&w=1200", source: "https://www.pexels.com/photo/modern-minimalist-living-room-interior-design-30650072/" },
    ].map((item) => <figure key={item.label}><div className="project-photo reference-photo" role="img" aria-label={item.label} style={{ backgroundImage: `url("${item.url}")` }}><a className="photo-source" href={item.source} target="_blank" rel="noreferrer">Photo source <span aria-hidden="true">↗</span></a></div><figcaption>{item.label}</figcaption></figure>)}</div></section>
  </main>;
}
