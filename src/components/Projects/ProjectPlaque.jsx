import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { ProjectImageCard } from './ProjectImageCard';

const hasGallery = (project) => Boolean(project.images?.length || project.caseStudy?.length);
const galleryOf = (project) =>
  project.images?.length ? project.images : project.caseStudy?.map((area) => area.imagem) ?? [];

// situação pela forma do ponto: cheio e verde-água quando está no ar, vazado quando ainda está sendo feito
const isLive = (status) => status === 'Em funcionamento';

// Um projeto numa placa de acrílico preto: a tela de um lado, o que é e o que dá para fazer do outro.
export function ProjectPlaque({ project, index, onOpenCaseStudy }) {
  const gallery = hasGallery(project);
  const visual = (
    <ProjectImageCard
      video={project.video}
      poster={project.poster ?? project.cover}
      images={galleryOf(project)}
      alt={project.title}
      gradientIndex={index}
    />
  );

  let screen = visual;
  if (gallery) {
    // a imagem tem setas próprias (botões), então não pode ficar dentro de outro botão: o clique na foto
    // abre o projeto e, pelo teclado, o caminho é o botão "Ver projeto" logo ao lado
    screen = (
      <div
        className="project-image-trigger"
        onClick={(event) => {
          if (!event.target.closest('button')) onOpenCaseStudy(project);
        }}
      >
        {visual}
      </div>
    );
  } else if (project.liveUrl && !project.video) {
    screen = (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-image-trigger"
        aria-label={`Visitar site de ${project.title}`}
      >
        {visual}
      </a>
    );
  }

  return (
    <article className="project-plaque acrylic acrylic--black">
      <div className="project-plaque__screen">{screen}</div>

      <div className="project-plaque__info">
        <p className="project-plaque__meta">
          <span>{project.category}</span>
          {project.status && (
            <span className={`project-plaque__status${isLive(project.status) ? ' is-live' : ''}`}>
              {project.status}
            </span>
          )}
        </p>
        <h2 className="project-plaque__title">{project.title}</h2>
        <p className="project-plaque__description">{project.description}</p>
        {project.stack?.length > 0 && (
          <p className="project-plaque__stack">
            <span>Feito com</span> {project.stack.join(' · ')}
          </p>
        )}

        <div className="project-plaque__actions">
          {gallery && (
            <button type="button" className="btn btn--primary" onClick={() => onOpenCaseStudy(project)}>
              Ver projeto
            </button>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${gallery ? 'btn--outline' : 'btn--primary'}`}
            >
              Visitar site
              <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código de ${project.title} no GitHub`}
              className="project-card__code-link"
            >
              <FaGithub aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
