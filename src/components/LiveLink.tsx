import type { Project } from "../content";

export function LiveLink({ project }: { project: Project }) {
  if (!project.liveUrl) return <span className="font-semibold text-haze">{project.status ?? "In development"}</span>;
  return (
    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="key key-dark">
      Open the live app<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
