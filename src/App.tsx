import { Contact, Education, Experience, Skills } from './components/Career';
import { IconTheme, Monogram } from './components/Icons';
import { About, Hero, Stops } from './components/Intro';
import { LogoSprite, Marquee } from './components/Tech';
import { Cases, Projects } from './components/Work';
import { marquee, navSections, profile } from './data/content';

// Vira HTML no build (vite.config.ts). Nada daqui roda no navegador: a interação fica em main.ts.
export function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <LogoSprite />
      <header className="header">
        <div className="progress" aria-hidden="true" />
        <div className="container">
          <a className="header__brand" href="#topo">
            <Monogram size={30} />
            {profile.name}
          </a>
          <nav aria-label="Seções">
            <ul>
              {navSections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" className="icon-btn" id="tema" aria-label="Alternar tema claro e escuro">
            <IconTheme size={20} />
          </button>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Marquee items={marquee} />
        <Stops />
        <About />
        <Cases />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
