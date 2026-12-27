import { Link } from "react-router";
import { PixelArrow } from "../components/Buddy";
import { CopyEmail } from "../components/CopyEmail";
import { HeroScene } from "../components/HeroScene";
import { ProjectMap } from "../components/ProjectMap";
import { useTyper } from "../components/useTyper";
import { projects, services, site } from "../content";
import { useOneUps } from "../lib/oneUps";

function Hero() {
  const typer = useTyper();
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16">
        <h1 className="text-[clamp(1.75rem,7.4vw,5rem)] leading-[1.15]">
          <span className="sr-only">I'm {site.name}. I build web apps, mobile apps and internal tools.</span>
          <span aria-hidden="true" className="block">I'm {site.name}.</span>
          <span aria-hidden="true" className="block">I build</span>
          {typer.line}
        </h1>
        <p className="mt-8 max-w-[50ch] text-lg leading-relaxed text-haze sm:text-xl">
          1up Engineering is my one-person software studio in Kansas City. You work directly with the person writing the code.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
          <Link to="/#contact" className="key key-sun">Start a project</Link>
          <Link to="/#projects" className="key key-dark">See my work</Link>
          {typer.toggle}
        </div>
      </div>
      <HeroScene />
    </section>
  );
}

function Services() {
  return (
    <section className="bg-cream text-night">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.6fr] md:py-28">
        <h2 className="text-4xl leading-tight sm:text-5xl">What you can hire me for</h2>
        <ul>
          {services.map((s) => {
            const proof = projects.find((p) => p.slug === s.proof);
            return (
              <li key={s.name} className="border-t-2 border-night/15 py-6 first:border-0 first:pt-1">
                <h3 className="text-2xl">{s.name}</h3>
                <p className="mt-2 max-w-[48ch] text-lg leading-relaxed">{s.body}</p>
                {proof && (
                  <Link to={`/projects/${proof.slug}`} className="link mt-2 inline-flex min-h-11 items-center font-semibold hover:!text-ridge">
                    See {proof.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function About() {
  const { found, find } = useOneUps();
  return (
    <section id="about" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.4fr] md:py-28">
      <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
        {site.photo ? (
          <img src={site.photo} alt={`Pixel art portrait of ${site.name}`} className="aspect-[2/3] w-full rounded-3xl object-cover object-top [image-rendering:pixelated]" />
        ) : (
          <div className="grid aspect-[4/5] w-full place-items-center rounded-3xl bg-moss text-haze">Your photo goes here</div>
        )}
        <button
          type="button"
          onClick={(e) => find("about", e.currentTarget)}
          aria-label="Hidden 1up"
          className={`absolute -bottom-3 -right-3 grid size-12 place-items-center rounded-xl bg-night transition-colors ${
            found.includes("about") ? "text-sun" : "text-ridge hover:text-sun"
          }`}
        >
          <PixelArrow className="size-5" />
        </button>
      </div>
      <div>
        <h2 className="text-4xl leading-tight sm:text-5xl">Hi, I'm Isaac</h2>
        <p className="mt-2 text-lg font-semibold text-sun">{site.title}, 1up Engineering</p>
        <div className="mt-6 max-w-[58ch] space-y-4 text-lg leading-relaxed">
          <p>I've been building software for seven years, and I run 1up Engineering from Kansas City.</p>
          <p>
            When you hire me, there's no account manager in the middle. I plan it with you, design it, build it and put it live, and I'm still the one who answers when you have a question later.
          </p>
          <p>Before all this I was an opera singer. Software turned out to have better hours.</p>
          <p>
            <a href={site.pressKit} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
              Meet the old me<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <span className="block text-base text-haze">My opera press kit. I sang as Isaac Frishman.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-moss">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <h2 className="text-4xl leading-tight sm:text-6xl">Ready, player two?</h2>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">
          Tell me what you're trying to build or fix. A few sentences is plenty to start.
        </p>
        <a href={`mailto:${site.email}`} className="link mt-8 inline-block break-all text-xl font-bold sm:text-3xl">{site.email}</a>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <CopyEmail />
          <a href={site.github} target="_blank" rel="noreferrer" className="link py-2 font-semibold">GitHub</a>
          {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer" className="link py-2 font-semibold">LinkedIn</a>}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <title>1up Engineering | Isaac Emery, software engineer in Kansas City</title>
      <meta name="description" content="Web apps, mobile apps and internal tools, built by Isaac Emery in Kansas City." />
      <Hero />
      <section id="projects" className="bg-deep">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <h2 className="text-4xl leading-tight sm:text-5xl">Pick a project</h2>
          <ProjectMap />
        </div>
      </section>
      <Services />
      <About />
      <Contact />
    </>
  );
}
