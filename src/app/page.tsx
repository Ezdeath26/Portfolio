import { person } from "@/resources/config";
import Avatar from "@/components/Avatar";
import Clock from "@/components/Clock";
import Reveal from "@/components/Reveal";
import Works from "@/components/Works";
import Resume from "@/components/Resume";

export default function Home() {
  return (
    <>
      <main className="wrap">
        <section className="hero">
          <Reveal>
            <Clock timeZone={person.location} locale={person.locale} />
            <h1>{person.firstName} <span>{person.lastName}</span></h1>
            <p className="role">{person.role}</p>
            <div className="meta">
              <span className="chip">🌐 {person.languages.join(" · ")}</span>
              <span className="chip">✉️ {person.email}</span>
            </div>
            <a className="btn" href={`mailto:${person.email}`}>Get in touch</a>
            <a className="btn ghost" href="#works">View my works</a>
            <a className="btn ghost" href="#resume">Resume</a>
          </Reveal>
          <Reveal>
            <Avatar src={person.avatar} initials={person.firstName[0] + person.lastName[0]} />
          </Reveal>
        </section>

        <section id="works">
          <Reveal><Works /></Reveal>
        </section>

        <Resume file="/resume.pdf" />
      </main>
      <footer>© {new Date().getFullYear()} {person.name}</footer>
    </>
  );
}