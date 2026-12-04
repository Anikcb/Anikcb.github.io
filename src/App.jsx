import Dither from './components/Dither.jsx';
import TextPressure from './components/TextPressure.jsx';
import CountUp from './components/CountUp.jsx';
import PixelCard from './components/PixelCard.jsx';
import StarBorder from './components/StarBorder.jsx';
import LogoLoop from './components/LogoLoop.jsx';
import CopyEmail from './components/CopyEmail.jsx';
import {
  EMAIL, GITHUB, LINKEDIN, NAME_LINES, TOOLS, STATS, EXPERIENCE, EDUCATION, LANGUAGES, CERTIFICATIONS, PROJECTS, CONTESTS, CHANNELS, TRAVEL,
} from './data.js';

const External = ({ href, className = 'btn', children }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top"><span className="mark">AC</span>Anik Chakraborty</a>
        <nav aria-label="Primary">
          <a className="n" href="#experience">Experience</a>
          <a className="n" href="#education">Education</a>
          <a className="n" href="#work">Projects</a>
          <a className="n" href="#contests">Contests</a>
          <a className="n" href="#channels">Writing</a>
          <StarBorder href="#contact">Contact</StarBorder>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <Dither />
      <div className="wrap">
        <p className="kicker"><i />M.Sc. student, Universität Koblenz · Frankfurt am Main, Germany</p>
        <TextPressure lines={NAME_LINES} />
        <div className="under">
          <div>
            <p className="intro">
              M.Sc. Web and Data Science student with nearly three years of professional full-stack experience
              in C#/.NET and Angular, from REST APIs to distributed systems. I also build machine learning, computer vision and robotics
              projects, and I'm an <b>ICPC Asia West Continent finalist</b>.
            </p>
            <div className="btns">
              <StarBorder href="#work">See projects →</StarBorder>
              <External href={GITHUB}>GitHub ↗</External>
              <External href={LINKEDIN}>LinkedIn ↗</External>
            </div>
          </div>
          <div className="now">
            <span className="lb">Currently</span>
            <h3>M.Sc. Web and Data Science, Universität Koblenz</h3>
            <p>Since October 2026. Before that, nearly three years as a software engineer at Orbitax Bangladesh.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <div className="wrap">
      <div className="nums">
        {STATS.map((s) => (
          <div className="num" key={s.label}>
            <strong><CountUp to={s.value} />{s.suffix && <small>{s.suffix}</small>}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({ id, title, lede, children }) {
  return (
    <section className="sec" id={id}>
      <div className="wrap">
        <div className="head"><h2>{title}</h2>{lede && <p>{lede}</p>}</div>
        {children}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience" lede="Nearly three years of full-stack and distributed-systems work, from associate to software engineer.">
      {EXPERIENCE.map((job) => (
        <article className="xp" key={job.org}>
          <span className="when">{job.when}</span>
          <div>
            <h3>{job.org}</h3>
            <p className="org">{job.place}</p>
            <ol className="roles">
              {job.roles.map((r) => (
                <li key={r.title}><b>{r.title}</b><span>{r.when}</span></li>
              ))}
            </ol>
            <div className="tags">{job.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          </div>
          <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </article>
      ))}
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education" lede="Now studying web and data science in Germany.">
      {EDUCATION.map((e) => (
        <article className="xp edu" key={e.degree}>
          <span className="when">{e.when}</span>
          <div><h3>{e.degree}</h3><p className="org">{e.school}</p></div>
        </article>
      ))}
      <div className="extras">
        <div>
          <h4>Languages</h4>
          {LANGUAGES.map((l) => (
            <p key={l.name}><b>{l.name}</b> <span className="lvl">{l.level}</span><br /><span className="sub">{l.detail}</span></p>
          ))}
        </div>
        <div>
          <h4>Certifications</h4>
          <ul className="certs">
            {CERTIFICATIONS.map((c) => (
              <li key={c.name}><span>{c.name} <span className="sub">· {c.by}</span></span><span className="sub">{c.year}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="work" title="Projects" lede="Robots, machine learning and tools, mostly built to fix something in front of me.">
      <div className="pg">
        {PROJECTS.map((p) => (
          <PixelCard key={p.name} href={p.url}>
            <span className="k">{p.kind}</span>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <span className="t"><span>{p.tags}</span>{p.url && <b>GitHub ↗</b>}</span>
          </PixelCard>
        ))}
      </div>
    </Section>
  );
}

function Contests() {
  return (
    <Section
      id="contests"
      title="Contest record"
      lede="With team CoU_Unpredictable_3207: two divisional titles in a row and a seat at the continent final."
    >
      <div className="cr">
        {CONTESTS.map((c) => {
          const inner = (
            <>
              <span className="rk">{c.rank}</span>
              <h3>{c.name}</h3>
              <span className="y">{c.year}{c.url && <> · <span className="s">Standings ↗</span></>}</span>
              <p>{c.detail}</p>
            </>
          );
          const key = `${c.name}-${c.year}`;
          return c.url
            ? <External key={key} className="ct" href={c.url}>{inner}</External>
            : <div key={key} className="ct">{inner}</div>;
        })}
      </div>
    </Section>
  );
}

function Channels() {
  return (
    <Section id="channels" title="Writing and video" lede="Where I explain what I build and solve, and share life on the road.">
      <div className="chs">
        {CHANNELS.map((c) => (
          <External key={c.url} className="ch" href={c.url}>
            <span className="k">{c.platform} · {c.lang}</span>
            <h3>{c.name}</h3>
            <p>{c.desc}</p>
            <span className="s">{c.cta} ↗</span>
          </External>
        ))}
      </div>
    </Section>
  );
}

function OffDuty() {
  return (
    <Section id="offduty" title="Off duty" lede="Trains to somewhere new, two wheels, and too many open tabs of chords.">
      <div className="off">
        {TRAVEL.map((t) => (
          <figure className="ph" key={t.src}>
            <img src={t.src} alt={t.alt} loading="lazy" />
            <figcaption>{t.caption}</figcaption>
          </figure>
        ))}
        <div className="gt">
          <p>Six strings and a long list of places to reach by train.</p>
          <span>Guitar · Travel · Robotics</span>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Let's build <em>something.</em></h2>
        <p className="mail">{EMAIL}</p>
        <div className="btns">
          <StarBorder big href={`mailto:${EMAIL}`}>Email me →</StarBorder>
          <CopyEmail email={EMAIL} />
          <External href={LINKEDIN}>LinkedIn ↗</External>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <LogoLoop items={TOOLS} />
        <Stats />
        <Experience />
        <Education />
        <Projects />
        <Contests />
        <Channels />
        <OffDuty />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Anik Chakraborty · Frankfurt am Main, Germany</span>
          <span>Built with React · effects adapted from React Bits</span>
        </div>
      </footer>
    </>
  );
}
