import { useMemo, useState } from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton/WhatsAppButton';
import { ProjectPlaque } from '../components/Projects/ProjectPlaque';
import { CaseStudyModal } from '../components/Projects/CaseStudyModal';
import { useSheen } from '../components/Acrylic/Acrylic';
import { hasClientsContent } from '../components/Clients/clientsData';
import { about, projects, socials, clientMedia, googleReviews } from '../data/content';
import '../components/Projects/Projects.css';
import './ProjectsPage.css';

const CATEGORY_ORDER = ['Landing page', 'Site institucional', 'E-commerce', 'Sistemas'];

// /projetos: a parede com todos os projetos, um por placa. O único filtro é a categoria,
// porque é assim que o dono do negócio pensa ("quero um site", "quero um sistema").
export function ProjectsPage() {
  const [category, setCategory] = useState(null);
  const [caseStudyProject, setCaseStudyProject] = useState(null);
  useSheen();

  const categories = useMemo(() => {
    const count = (name) => projects.filter((project) => project.category === name).length;
    return CATEGORY_ORDER.filter((name) => count(name) > 0).map((name) => ({ name, count: count(name) }));
  }, []);

  const shown = category ? projects.filter((project) => project.category === category) : projects;

  return (
    <>
      <Header name={about.name} showClients={hasClientsContent(clientMedia, googleReviews)} current="projetos" />
      <main className="projects-page">
        <header className="projects-page__head">
          <a href="/" className="projects-page__back">
            <FiArrowLeft aria-hidden="true" />
            Voltar ao início
          </a>
          <h1 className="section-title projects-page__title">Todos os projetos</h1>
          <p className="projects__note">
            Alguns projetos não estão listados aqui por serem sistemas internos de empresas (como controle de
            agendamento de exames, controle de férias, entre outros) que lidam com informações sensíveis e por isso
            não podem ser exibidos publicamente.
          </p>
        </header>

        {categories.length > 1 && (
          <div className="projects-page__filter" role="group" aria-label="Filtrar por categoria">
            {[{ name: null, label: 'Todos', count: projects.length }, ...categories].map((item) => (
              <button
                key={item.name ?? 'todos'}
                type="button"
                className="projects-page__tab"
                aria-pressed={category === item.name}
                onClick={() => setCategory(item.name)}
              >
                {item.label ?? item.name}
                <span className="projects-page__count">{item.count}</span>
              </button>
            ))}
          </div>
        )}

        <ul className="projects-page__list" aria-label="Projetos">
          {shown.map((project) => (
            <li key={project.id}>
              <ProjectPlaque
                project={project}
                index={projects.indexOf(project)}
                onOpenCaseStudy={setCaseStudyProject}
              />
            </li>
          ))}
        </ul>

        <a href="/#contato" className="projects-page__next">
          <span>Quer um projeto assim para o seu negócio?</span>
          <strong>
            Deixar meus dados
            <FiArrowRight aria-hidden="true" />
          </strong>
        </a>
      </main>
      <Footer name={about.name} />
      <WhatsAppButton href={socials.whatsapp} />
      <CaseStudyModal project={caseStudyProject} onClose={() => setCaseStudyProject(null)} />
    </>
  );
}
