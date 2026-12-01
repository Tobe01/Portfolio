import { useMemo, useRef, useState } from "react";
import professionalWork, { getValidCtas } from "../../data/professionalWork";
import projects from "../../data/projects";
import profile from "../../data/profile";
import useScrollEdges from "../../hooks/useScrollEdges";
import Container from "../layout/Container";
import Chip from "../ui/Chip";
import Icon from "../ui/Icon";
import Modal from "../ui/Modal";
import Reveal from "../ui/Reveal";
import ProfessionalWorkCard from "./ProfessionalWorkCard";

const PROJECT_TABS = [
  {
    id: "professional",
    items: professionalWork,
    label: "Professional Contributions",
  },
  { id: "personal", items: projects, label: "Personal Projects" },
];

function ProjectsSection({
  description = profile.pageHeaders.projects.description,
  id = "projects",
  title = profile.pageHeaders.projects.title,
}) {
  const [activeTabId, setActiveTabId] = useState(PROJECT_TABS[0].id);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const projectsViewportRef = useRef(null);
  const { canScrollBack, canScrollForward } = useScrollEdges(
    projectsViewportRef,
    activeTabId,
  );

  const activeTab = PROJECT_TABS.find((tab) => tab.id === activeTabId);
  const activeItems = activeTab.items;

  const activeProject = useMemo(
    () =>
      PROJECT_TABS.flatMap((tab) => tab.items).find(
        (project) => project.id === activeProjectId,
      ) ?? null,
    [activeProjectId],
  );

  const closeProjectModal = () => {
    setIsProjectModalOpen(false);
  };

  const modalTitleId = activeProject
    ? `${activeProject.id}-modal-title`
    : undefined;
  const projectCtas = getValidCtas(activeProject?.ctas);
  const projectStack = activeProject?.stack ?? [];
  const projectContributions = activeProject?.contributions ?? [];
  const projectChallenges = activeProject?.challenges ?? [];
  const showDevelopmentNote =
    !projectCtas.length && !professionalWork.includes(activeProject);
  const hasModalActions = Boolean(projectCtas.length || showDevelopmentNote);

  const openProjectModal = (projectId) => {
    setActiveProjectId(projectId);
    setIsProjectModalOpen(true);
  };

  const selectTab = (tabId) => {
    if (tabId === activeTabId) {
      return;
    }

    setActiveTabId(tabId);
    projectsViewportRef.current?.scrollTo({ left: 0 });
  };

  const scrollProjects = (direction) => {
    const viewport = projectsViewportRef.current;

    viewport?.scrollBy({
      left: direction * viewport.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="section section--projects" id={id}>
      <Container>
        <Reveal as="div" className="section-heading">
          <p className="section-eyebrow">Selected</p>
          <h2>{title}</h2>
          <p className="section-description">{description}</p>
        </Reveal>

        <Reveal as="div" className="projects-tabs" delay={30}>
          {PROJECT_TABS.map((tab) => (
            <button
              aria-pressed={tab.id === activeTabId}
              className={`button ${tab.id === activeTabId ? "button--primary" : "button--secondary"}`}
              key={tab.id}
              onClick={() => selectTab(tab.id)}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </Reveal>

        {activeItems.length ? (
          <Reveal as="div" className="projects-row" delay={50}>
            <button
              aria-label="Previous projects"
               className={`slider-arrow slider-arrow--prev projects-row__arrow projects-row__arrow--prev${canScrollBack ? "" : " is-hidden"}`}
              onClick={() => scrollProjects(-1)}
              type="button"
            >
              <Icon name="arrow-left" size={16} />
            </button>

            <div
              className="projects-row__viewport"
              data-can-scroll-back={canScrollBack}
              data-can-scroll-forward={canScrollForward}
              ref={projectsViewportRef}
            >
              <div className="projects-row__track">
                {activeItems.map((item) => (
                  <ProfessionalWorkCard
                    item={item}
                    key={item.id}
                    onOpen={openProjectModal}
                  />
                ))}
              </div>
            </div>

            <button
              aria-label="Next projects"
              className={`slider-arrow slider-arrow--next projects-row__arrow projects-row__arrow--next${canScrollForward ? "" : " is-hidden"}`}
              onClick={() => scrollProjects(1)}
              type="button"
            >
              <Icon name="arrow-right" size={16} />
            </button>
          </Reveal>
        ) : (
          <Reveal as="p" className="section-placeholder">
            Projects will be added soon.
          </Reveal>
        )}
      </Container>

      <Modal
        isOpen={isProjectModalOpen && Boolean(activeProject)}
        onClose={closeProjectModal}
        titleId={modalTitleId}
      >
        {activeProject ? (
          <div className="project-modal">
            <header className="project-modal__header">
              <h3 id={modalTitleId}>{activeProject.name}</h3>
              <p className="project-modal__tagline">
                {activeProject.description}
              </p>
            </header>

            <p>{activeProject.longDescription}</p>

            <section className="project-modal__section">
              <h4>My involvement</h4>
              <p>{activeProject.involvement}</p>
            </section>

            {projectContributions.length ? (
              <section className="project-modal__section">
                <h4>Key contributions</h4>
                <ul className="project-modal__list">
                  {projectContributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="project-modal__section">
              <h4>Stack</h4>
              <div className="chip-row">
                {projectStack.map((item) => (
                  <Chip key={item} label={item} />
                ))}
              </div>
            </section>

            <section className="project-modal__section">
              <h4>Challenges</h4>
              <ul className="project-modal__list">
                {projectChallenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </section>

            {hasModalActions ? (
              <div className="project-modal__actions">
                {projectCtas.map((cta) => (
                  <a
                    className="button button--secondary"
                    href={cta.url}
                    key={cta.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {cta.label}
                  </a>
                ))}

                {showDevelopmentNote ? (
                  <p className="section-muted">
                    Development in progress (75%). Not yet production-ready.
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

export default ProjectsSection;
