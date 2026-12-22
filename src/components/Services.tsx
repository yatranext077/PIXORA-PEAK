import React, { useState } from 'react';
import {
  Code2,
  Globe,
  Smartphone,
  Palette,
  Cloud,
  BrainCircuit,
  Workflow,
  Compass,
  ArrowUpRight,
  X,
  Check,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/content';
import { Reveal } from './Reveal';

const ICON_MAP = {
  Code2,
  Globe,
  Smartphone,
  Palette,
  Cloud,
  BrainCircuit,
  Workflow,
  Compass,
};

const SERVICE_GROUPS: Record<string, string[]> = {
  All: SERVICES.map((s) => s.id),
  'Software & Web': ['custom-software', 'web-development', 'api-integration'],
  'Mobile & Design': ['mobile-app-development', 'ui-ux-design'],
  'Cloud, AI & Advisory': ['cloud-solutions', 'ai-automation', 'it-consulting'],
};

interface ServicesProps {
  onRequestServiceQuote: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onRequestServiceQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredServices = SERVICES.filter((s) =>
    SERVICE_GROUPS[activeFilter]?.includes(s.id)
  );

  const handleQuoteRedirect = (serviceTitle: string) => {
    setSelectedService(null);
    onRequestServiceQuote(serviceTitle);
  };

  return (
    <section
      id="services"
      className="py-14 sm:py-18 bg-[#E4DDD1] text-[#23211D] border-y border-[#23211D]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Tabs */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
              What We Deliver
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#23211D]">
              End-to-End Engineering &amp; Digital Capabilities
            </h2>
            <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-[#5C554D]">
              From bespoke software platforms to cloud infrastructure and AI
              automation, every engagement is engineered for security, speed, and
              long-term maintainability.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter services"
          >
            {Object.keys(SERVICE_GROUPS).map((group) => {
              const active = activeFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(group)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#23211D] text-[#F7F3EC]'
                      : 'border border-[#23211D]/15 bg-[#F7F3EC] text-[#23211D] hover:border-[#A67B48]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Service Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <Reveal key={service.id} delayMs={index * 45} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A67B48]/70 hover:shadow-[0_14px_32px_rgba(35,33,29,0.08)]">
                  {/* Consistent 4:3 Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#23211D]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#23211D]/45 via-transparent to-transparent"
                    />
                    {/* Simple Icon Badge */}
                    <div className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F7F3EC]/25 bg-[#23211D]/90 text-[#C5965E]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug text-[#23211D] group-hover:text-[#A67B48] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C554D]">
                      {service.description}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[#23211D]/10 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#23211D] transition-colors hover:text-[#A67B48] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67B48] rounded"
                      >
                        Learn More
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestServiceQuote(service.title)}
                        className="text-xs font-semibold text-[#A67B48] hover:text-[#23211D] transition-colors"
                      >
                        Quote &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#23211D]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-xl border border-[#23211D]/18 bg-[#F7F3EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#23211D]">
              <img
                src={selectedService.image}
                alt={selectedService.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#23211D]/80 via-[#23211D]/20 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#23211D]/85 text-[#F7F3EC] hover:bg-[#A67B48] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5965E]">
                  Service Capability
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-1 text-2xl font-semibold text-[#F7F3EC]"
                >
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-base leading-relaxed text-[#5C554D]">
                {selectedService.description}
              </p>

              <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#23211D]">
                Key Engineering Focus
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#23211D]"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#A67B48]/18 text-[#A67B48]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#23211D]/12 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-lg border border-[#23211D]/20 px-5 py-2.5 text-sm font-medium text-[#23211D] hover:bg-[#E4DDD1] transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleQuoteRedirect(selectedService.title)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#23211D] px-6 py-2.5 text-sm font-semibold text-[#F7F3EC] hover:bg-[#A67B48] transition-colors"
                >
                  Request Quote for This Service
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
