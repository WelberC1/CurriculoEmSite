import { about, heroFacts, profile, stops, workAreas } from '../data/content';
import { IconGithub, IconLinkedin, IconMail, WorkGlyph } from './Icons';
import { scenes } from './Scenes';

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

/** Título cujas palavras sobem ao entrar na tela. */
export function Title({ text, id }: { text: string; id?: string }) {
  return (
    <h2 id={id} className="title" data-reveal>
      {text.split(' ').map((word, i, all) => (
        <span key={i}>
          <span className="title__mask">
            <span style={at(i)}>{word}</span>
          </span>
          {i < all.length - 1 && ' '}
        </span>
      ))}
    </h2>
  );
}

export function SocialLinks() {
  return (
    <>
      <a className="btn" href={profile.linkedin}>
        <IconLinkedin size={18} />
        LinkedIn
      </a>
      <a className="btn" href={profile.github}>
        <IconGithub size={18} />
        GitHub
      </a>
    </>
  );
}

// Cada link remonta os pontos de luz num desenho (src/particles.ts) e leva ao painel de mesma posição.
const signs = ['Integrações', 'Web', 'Desktop', 'Robôs', 'Financeiro'];

export function Hero() {
  return (
    <section className="hero dark" id="topo">
      <canvas aria-hidden="true" />
      <div className="hero__in container">
        <div className="hero__text">
          <div className="who">
            <img src={profile.photo} width={320} height={320} fetchPriority="high" alt="Foto de Welber Caetano Santos" />
            <p>{profile.role}</p>
          </div>
          <h1>{profile.name}</h1>
          <p className="hero__lead">{profile.lead}</p>
          <ul className="facts">
            {heroFacts.map((fact) => (
              <li key={fact.value}>
                <strong>{fact.value}</strong> {fact.label}
              </li>
            ))}
          </ul>
          <div className="actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <IconMail size={18} />
              Falar comigo
            </a>
            <a className="btn" href="#sobre">
              Ir para o currículo
            </a>
          </div>
        </div>
        <div className="hero__stage" aria-hidden="true" />
        <nav className="hero__nav" aria-label="O que eu faço">
          <p>Vem ver o que eu faço.</p>
          <ul>
            {signs.map((sign, i) => (
              <li key={sign}>
                <a href={`#parada-${i}`}>{sign}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function Stops() {
  return (
    <div className="stops container">
      {stops.map(({ title, text, items, note, say, link, more }, i) => {
        const Scene = scenes[i];
        return (
          <section className="stop" key={title} id={`parada-${i}`} data-view>
            <div className="stop__in">
              <div className="stop__text">
                <h2>{title}</h2>
                <p className="stop__say">{say}</p>
                <p>{text}</p>
                {items && (
                  <ul className="bullets">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <div className="actions">
                  <a className="btn btn--primary" href={link.href}>
                    {link.label}
                  </a>
                  {more && (
                    <a className="btn" href={more.href}>
                      {more.label}
                    </a>
                  )}
                </div>
                {note && <p className="stop__note">{note}</p>}
              </div>
              <div className="stop__stage dark">
                <div className="scene" aria-hidden="true" data-tilt>
                  <Scene />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function About() {
  return (
    <section className="section container" id="sobre">
      <Title text="Sobre mim" />
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((text, i) => (
            <p key={text} data-reveal style={at(i)}>
              {text}
            </p>
          ))}
        </div>
        <ul className="areas">
          {workAreas.map((area, i) => (
            <li key={area.title} data-tone={area.icon} data-reveal data-tilt style={at(i % 2)}>
              <span className="glyph">
                <WorkGlyph name={area.icon} size={26} />
              </span>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
