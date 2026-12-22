import React, { useState } from 'react';
import { Eye, X, ArrowUpRight, Layers } from 'lucide-react';
import { PORTFOLIO_EXAMPLES, ProjectItem } from '../data/content';
import { Reveal } from './Reveal';

interface PortfolioProps {
  onRequestProjectDiscussion: (projectTitle: string) => void;
}

const PROJECT_FILTERS: Record<string, string[]> = {
  All: PORTFOLIO_EXAMPLES.map((p) => p.id),
  'Web & Commerce': ['corporate-website', 'ecommerce-platform'],
  'Enterprise & SaaS': ['saas-dashboard', 'crm-management-system'],
  'Mobile & AI': ['mobile-application', 'ai-powered-application'],
};

export const Portfolio: React.FC<PortfolioProps> = ({
  onRequestProjectDiscussion,
}) => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [modalTab, setModalTab] = useState<'overview' | 'architecture'>('overview');

  const visibleProjects = PORTFOLIO_EXAMPLES.filter((p) =>
    PROJECT_FILTERS[activeFilter]?.includes(p.id)
  );

  const openProjectModal = (project: ProjectItem) => {
    setModalTab('overview');
    setActiveProject(project);
  };

  return (
    <section
      id="projects"
      className="py-14 sm:py-18 bg-[#E4DDD1] text-[#23211D] border-y border-[#23211D]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
              Portfolio &amp; Capability Showcases
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#23211D]">
              Solution Blueprints &amp; Example Builds
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C554D] rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] px-4 py-3">
            The showcases below are illustrative example concepts demonstrating
            our architecture, UI systems, and engineering capabilities across core
            digital product categories.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter example projects"
        >
          {Object.keys(PROJECT_FILTERS).map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#23211D] text-[#F7F3EC]'
                    : 'border border-[#23211D]/15 bg-[#F7F3EC] text-[#23211D] hover:border-[#A67B48]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Showcase Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 50} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A67B48]/70 hover:shadow-[0_14px_32px_rgba(35,33,29,0.08)]">
                {/* Preview Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#23211D]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#23211D]/35 via-transparent to-transparent"
                  />
                  {/* Clear Example Concept Badge */}
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-md border border-[#F7F3EC]/25 bg-[#23211D]/88 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EC]">
                    <Layers className="h-3 w-3 text-[#C5965E]" />
                    Example Concept
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-[#23211D] group-hover:text-[#A67B48] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5C554D]">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#23211D]/12 bg-[#EFE9DF] px-2.5 py-1 text-xs font-medium text-[#23211D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Project Button */}
                  <div className="mt-5 border-t border-[#23211D]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#23211D]/20 bg-[#EFE9DF] px-5 py-2.5 text-sm font-semibold text-[#23211D] transition-colors duration-200 hover:border-[#23211D] hover:bg-[#23211D] hover:text-[#F7F3EC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67B48]"
                    >
                      <Eye className="h-4 w-4" />
                      View Project
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Showcase Detail Modal with Tabs */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#23211D]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-[#23211D]/18 bg-[#F7F3EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#23211D]">
              <img
                src={activeProject.image}
                alt={activeProject.imageAlt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#23211D]/85 text-[#F7F3EC] hover:bg-[#A67B48] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="absolute bottom-4 left-6 inline-flex items-center gap-1.5 rounded-md bg-[#23211D]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5965E]">
                {activeProject.category}
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3
                  id="project-modal-title"
                  className="text-2xl font-semibold text-[#23211D]"
                >
                  {activeProject.title}
                </h3>

                <div className="inline-flex rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] p-1">
                  <button
                    type="button"
                    onClick={() => setModalTab('overview')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      modalTab === 'overview'
                        ? 'bg-[#23211D] text-[#F7F3EC]'
                        : 'text-[#5C554D] hover:text-[#23211D]'
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab('architecture')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      modalTab === 'architecture'
                        ? 'bg-[#23211D] text-[#F7F3EC]'
                        : 'text-[#5C554D] hover:text-[#23211D]'
                    }`}
                  >
                    Architecture &amp; Stack
                  </button>
                </div>
              </div>

              {modalTab === 'overview' ? (
                <p className="mt-4 text-base leading-relaxed text-[#5C554D]">
                  {activeProject.description}
                </p>
              ) : (
                <div className="mt-4 rounded-lg border border-[#23211D]/12 bg-[#EFE9DF] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67B48]">
                    Solution Architecture Notes
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#23211D]">
                    {activeProject.architectureNotes}
                  </p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#23211D]/12 bg-[#EFE9DF] px-3 py-1 text-xs font-medium text-[#23211D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#23211D]/12 pt-5">
                <span className="text-xs text-[#5C554D]">
                  Sample capability blueprint &bull; Customizable for your organization
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeProject.title;
                    setActiveProject(null);
                    onRequestProjectDiscussion(title);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#23211D] px-6 py-2.5 text-sm font-semibold text-[#F7F3EC] hover:bg-[#A67B48] transition-colors"
                >
                  Build Something Similar
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
