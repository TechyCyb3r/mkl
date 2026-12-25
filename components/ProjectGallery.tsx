"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/data/types";

const filters = ["All", "Civil", "Interior", "Exterior"];

function shuffleProjects(projects: Project[]) {
  const shuffled = [...projects];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const [orderedProjects, setOrderedProjects] = useState(projects);

  useEffect(() => {
    setOrderedProjects(shuffleProjects(projects));
  }, [projects]);

  const visible = filter === "All" ? orderedProjects : orderedProjects.filter((project) => project.category === filter);

  return <>
    <div className="project-filters" role="group" aria-label="Filter projects">
      {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
    </div>
    <div className="project-grid">
      {visible.map((project, index) => <figure className="project-figure" key={project.id}>
        <div className={`project-photo project-photo-${index % 3 + 1}`} role="img" aria-label={`${project.category} demo project: ${project.name}`}>
          {project.image && <img src={project.image} alt="" loading="lazy" decoding="async" />}
          {!project.image && <span>Project photo</span>}
          {project.source && <a className="photo-source" href={project.source} target="_blank" rel="noreferrer" aria-label={`View photo source for ${project.name}`}>Photo source <span aria-hidden="true">↗</span></a>}
        </div>
        <figcaption><b>{project.name}</b><span>{project.category} · {project.location}</span></figcaption>
      </figure>)}
      {visible.length === 0 && <p className="empty-projects">No projects in this category yet.</p>}
    </div>
  </>;
}
