import { certifications, education, experience, profile, skillGroups } from '../data/content';
import { IconBadge, IconCheck, IconCopy, SkillGlyph } from './Icons';
import { SocialLinks, Title } from './Intro';
import { TechList } from './Tech';

export function Skills() {
  return (
    <section className="section container" id="skills">
      <Title text="Tecnologias" />
      <ul className="skills" data-reveal>
        {skillGroups.map((group) => (
          <li key={group.label}>
            <h3>
              <SkillGlyph name={group.icon} size={20} />
              {group.label}
            </h3>
            <TechList items={group.items} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section container" id="experiencia">
      <Title text="Experiência" />
      <ol className="jobs">
        {experience.map((job) => (
          <li key={job.role} data-reveal>
            <div className="jobs__head">
              <p className="mono">{job.period}</p>
              <h3>{job.role}</h3>
              <p>{job.company}</p>
              <p className="muted">{job.location}</p>
            </div>
            <ul className="bullets">
              {job.bullets.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Education() {
  return (
    <section className="section container" id="formacao">
      <Title text="Formação" />
      <div className="education">
        <ol className="degrees">
          {education.map((item) => (
            <li key={item.course} data-reveal>
              <span className="degrees__logo">
                <img src={item.logo} alt="" width={80} height={48} />
              </span>
              <div>
                <p className="mono">{item.period}</p>
                <h3>{item.course}</h3>
                <p className="muted">{item.school}</p>
                {item.notes.length > 0 && (
                  <ul className="bullets">
                    {item.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="certs" data-reveal data-tilt>
          <h3>Certificações</h3>
          <ul>
            {certifications.map((cert) => (
              <li key={cert.name}>
                <IconBadge size={20} />
                <div>
                  {cert.name}
                  <span className="muted">
                    {cert.issuer}, {cert.year}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contato">
      <div className="container">
        <Title text="Vamos conversar" />
        <a className="contact__mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="actions">
          <button type="button" className="btn btn--primary" id="copiar" data-email={profile.email}>
            <IconCopy size={18} />
            <IconCheck size={18} />
            <span aria-live="polite">Copiar e-mail</span>
          </button>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
