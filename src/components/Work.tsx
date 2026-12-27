import { caseFlows, cases, featuredProjects, otherRepos, type FlowStep, type Project } from '../data/content';
import { CaseGlyph, IconArrowUpRight, IconGithub, StepGlyph } from './Icons';
import { TrailArt } from './Art';
import { Title } from './Intro';
import { TechList } from './Tech';

function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flow" aria-label="Como funciona">
      {steps.map(({ icon, items }, i) => (
        <li key={icon} style={{ '--i': i } as React.CSSProperties}>
          <span className="glyph">
            <StepGlyph icon={icon} />
          </span>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function Cases() {
  return (
    <section className="section container" id="casos">
      <Title text="Problemas que resolvi" />
      <div className="cases" data-reveal data-view>
        <div className="cases__tabs" role="tablist" aria-label="Casos">
          {cases.map((item, i) => (
            <button key={item.title} type="button" role="tab" id={`aba-${i}`} aria-controls={`caso-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
              <CaseGlyph name={item.icon} size={20} />
              {item.title}
            </button>
          ))}
        </div>
        {cases.map((item, i) => (
          <article key={item.title} className="case" role="tabpanel" id={`caso-${i}`} aria-labelledby={`aba-${i}`} hidden={i > 0}>
            <h3>{item.title}</h3>
            <Flow steps={caseFlows[i]} />
            <dl>
              <div>
                <dt>Problema</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt>Solução</dt>
                <dd>{item.solution}</dd>
              </div>
              <div className="case__result">
                <dt>Resultado</dt>
                <dd>{item.result}</dd>
              </div>
            </dl>
            <TechList items={item.stack} />
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project" data-art={project.art} style={{ '--i': index } as React.CSSProperties}>
      <div className="project__text">
        <h3>{project.name}</h3>
        <p className="project__tagline">{project.tagline}</p>
        <p>{project.description}</p>
        <ul className="bullets">
          {project.highlights.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <TechList items={project.stack} />
        <div className="actions">
          {project.site && (
            <a className="btn btn--primary" href={project.site}>
              Abrir o site
              <IconArrowUpRight size={16} />
            </a>
          )}
          {[{ url: project.repo, label: project.secondaryRepo ? 'Código do aplicativo' : 'Ver o código' }, project.secondaryRepo && { url: project.secondaryRepo.url, label: 'Código da API' }].map(
            (repo) =>
              repo && (
                <a className="btn" key={repo.url} href={repo.url}>
                  <IconGithub size={18} />
                  {repo.label}
                </a>
              ),
          )}
        </div>
      </div>
      <div className="project__art" data-view>
        {project.art === 'mapa' ? (
          <img src="/img/brasil-medido.webp" width={1280} height={800} loading="lazy" alt="Tela do Brasil Medido: mapa com a taxa de desocupação de cada estado" />
        ) : (
          <div className="scene">
            <TrailArt />
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section className="section container" id="projetos">
      <Title text="Projetos" />
      <div className="projects">
        {featuredProjects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
      <ul className="repos">
        {otherRepos.map((repo) => (
          <li key={repo.name} data-reveal>
            <a href={repo.url}>
              <IconGithub size={18} />
              {repo.name}
            </a>
            <span>{repo.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
