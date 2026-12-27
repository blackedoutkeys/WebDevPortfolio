import { Link, useParams } from "react-router";
import { LiveLink } from "../components/LiveLink";
import { Poster } from "../components/Poster";
import { projects } from "../content";
import { NotFound } from "./NotFound";

export function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8 md:pb-28">
      <title>{`${project.name} | 1up Engineering`}</title>
      <meta name="description" content={project.summary} />
      <Link to="/#projects" className="link inline-flex min-h-11 items-center font-semibold">All projects</Link>

      <div className="mt-6 grid items-end gap-6 md:grid-cols-[1.6fr_1fr] md:gap-12">
        <div>
          <h1 className="text-5xl leading-tight sm:text-7xl">{project.name}</h1>
          <p className="mt-4 max-w-[46ch] text-xl leading-relaxed">{project.summary}</p>
        </div>
        <div className="md:justify-self-end"><LiveLink project={project} prominent={!!project.liveLabel} /></div>
      </div>

      <Poster project={project} className="mt-10" />

      <div className="mt-14 grid gap-12 md:grid-cols-[1.6fr_1fr] md:gap-20">
        <div className="max-w-[62ch] space-y-12 text-lg leading-relaxed">
          <section>
            <h2 className="text-2xl sm:text-3xl">The problem</h2>
            <p className="mt-4">{project.problem}</p>
          </section>
          <section>
            <h2 className="text-2xl sm:text-3xl">What I built</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-sun">
              {project.built.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl sm:text-3xl">{project.hard.title}</h2>
            <p className="mt-4">{project.hard.body}</p>
          </section>
        </div>
        <dl className="space-y-7 text-lg">
          {project.usage && <div><dt className="font-bold text-sun">In use by</dt><dd className="mt-1">{project.usage}</dd></div>}
          <div><dt className="font-bold text-sun">Type</dt><dd className="mt-1">{project.kind}</dd></div>
          <div><dt className="font-bold text-sun">My role</dt><dd className="mt-1">{project.role}</dd></div>
          <div><dt className="font-bold text-sun">Built with</dt><dd className="mt-1 leading-relaxed">{project.tech.join(", ")}</dd></div>
        </dl>
      </div>

      {project.gallery && (
        <section className="mt-20">
          <h2 className="text-2xl sm:text-3xl">A look inside</h2>
          <p className="mt-3 text-haze">The people, companies and venues in these screenshots are made up.</p>
          <div className={`mt-8 grid gap-x-8 gap-y-10 ${project.phoneGallery ? "sm:grid-cols-3" : "md:grid-cols-2"}`}>
            {project.gallery.map((shot) => (
              <figure key={shot.src} className={project.phoneGallery ? "mx-auto w-full max-w-72 sm:max-w-none" : "md:first:col-span-2"}>
                <a href={shot.src} target="_blank" rel="noreferrer" className="block">
                  <img src={shot.src} alt={shot.alt} loading="lazy" className={`w-full rounded-2xl object-cover object-top ${project.phoneGallery ? "aspect-[750/1408]" : "aspect-[16/9]"}`} />
                  <span className="sr-only">Open full size in a new tab</span>
                </a>
                <figcaption className="mt-3 text-lg">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="mt-20 flex flex-wrap gap-5">
        <Link to={`/projects/${next.slug}`} className="key key-sun">Next project: {next.name}</Link>
        <Link to="/#contact" className="key key-dark">Start a project</Link>
      </div>
    </article>
  );
}
