import Link from "next/link";
import Icon from "@/components/Icon";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: { label: string; href: string };
  image?: { url: string; source: string };
  variant?: "home" | "about" | "services" | "projects" | "contact";
}

export default function PageHero({ eyebrow, title, description, action, image, variant = "about" }: PageHeroProps) {
  const heroImage = image ?? { url: "https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&dpr=1&h=750&w=1260", source: "https://www.pexels.com/photo/exterior-of-a-modern-villa-13752348/" };
  return (
    <section className={`page-hero page-hero-${variant}`}>
      <div className="hero-picture hero-picture-photo" data-picture-slot="" role="img" aria-label="Architecture demo photo" style={{ backgroundImage: `linear-gradient(180deg,rgba(10,25,44,.04),rgba(10,25,44,.3)),url("${heroImage.url}")` }}>
        <a className="hero-photo-source" href={heroImage.source} target="_blank" rel="noreferrer">Demo photo · Pexels <span aria-hidden="true">↗</span></a>
        <span className="picture-caption">MK&amp;L · SIKAR</span>
      </div>
      <div className="hero-panel">
        <p className="hero-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
        {action && <Link className="hero-action" href={action.href}>{action.label}<Icon name="arrow" /></Link>}
      </div>
    </section>
  );
}
