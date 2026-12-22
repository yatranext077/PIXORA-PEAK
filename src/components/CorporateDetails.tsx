import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Briefcase,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  HelpCircle,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { Reveal } from './Reveal';

const GOVERNANCE_PILLARS = [
  {
    id: 'security-stewardship',
    title: 'Security & Data Stewardship',
    subtitle: 'Confidentiality • Responsible Engineering',
    badge: 'NDA-Ready',
    statusLabel: 'Confidentiality-First',
    secondaryMeta: 'Client IP Protection',
    description:
      'Every engagement is structured around confidentiality, least-privilege access, and secure engineering practices designed to safeguard business data and intellectual property.',
    tags: ['Data Confidentiality', 'Access Controls', 'IP Ownership'],
    icon: Lock,
    actions: [
      {
        label: 'Privacy Policy',
        to: '/privacy-policy',
        icon: FileText,
        type: 'route' as const,
      },
      {
        label: 'Terms & Conditions',
        to: '/terms-and-conditions',
        icon: ShieldCheck,
        type: 'route' as const,
      },
    ],
  },
  {
    id: 'engagement-standards',
    title: 'Engagement & Delivery Standards',
    subtitle: 'Structured Process • Direct Accountability',
    badge: 'Milestone-Based',
    statusLabel: 'Clear Governance',
    secondaryMeta: 'Gurugram, Haryana',
    description:
      'From initial scoping to post-launch handover, projects follow documented specifications, transparent commercial terms, and predictable milestones with direct team collaboration.',
    tags: ['Clear Deliverables', 'Transparent Billing', 'Post-Launch Care'],
    icon: Briefcase,
    actions: [
      {
        label: 'Start a Conversation',
        to: '#contact',
        icon: ArrowUpRight,
        type: 'anchor' as const,
      },
      {
        label: 'Browse FAQ',
        to: '/faq',
        icon: HelpCircle,
        type: 'route' as const,
      },
    ],
  },
];

export const CorporateDetails: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="corporate-info"
      className="py-14 sm:py-18 bg-[#E4DDD1] text-[#23211D] border-t border-[#23211D]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#23211D]/12 pb-6">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
                How We Operate
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#23211D]">
                Governance &amp; Client Standards
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5C554D] max-w-md">
              Operational standards and commercial principles guiding every
              engagement with {COMPANY_CONFIG.name}.
            </p>
          </div>

          {/* Governance & Client Engagement Standards */}
          <div className="mt-8 rounded-xl border border-[#23211D]/14 bg-[#23211D] p-6 sm:p-8 text-[#E4DDD1]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DFD0B8]/14 pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5965E]/15 border border-[#C5965E]/40 text-[#DDA96F]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#EFE6D8]">
                    Operating Framework
                  </h3>
                  <p className="text-xs text-[#CBBBA4]">
                    Confidentiality, Accountability &amp; Delivery Discipline
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5965E]/35 bg-[#C5965E]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6C594] self-start sm:self-auto">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Transparent Practices
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {GOVERNANCE_PILLARS.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#C5965E]/28 bg-[#181512]/92 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5965E]/70 hover:bg-[#1E1A15]"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C5965E]/60 bg-gradient-to-br from-[#3A3025] to-[#1D1813] text-[#E6C594] shadow-inner">
                            <Icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="text-lg sm:text-xl font-semibold tracking-wide text-[#EFE6D8] group-hover:text-[#DDA96F] transition-colors">
                              {item.title}
                            </h4>
                            <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[#CBBBA4]">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5965E]/45 bg-[#C5965E]/14 px-3 py-1 text-xs font-semibold text-[#E6C594]">
                          {item.badge}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-[#CBBBA4]">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#26211B] px-2.5 py-1 border border-[#DFD0B8]/10">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                          {item.statusLabel}
                        </span>
                        <span className="inline-flex items-center rounded-md bg-[#26211B] px-2.5 py-1 border border-[#DFD0B8]/10">
                          {item.secondaryMeta}
                        </span>
                      </div>

                      <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#CBBBA4]/90">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#C5965E]/25 bg-[#26211B]/80 px-3 py-1 text-[11px] font-medium text-[#E6C594]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#DFD0B8]/12 pt-4">
                      {item.actions.map((action) => {
                        const ActionIcon = action.icon;
                        const className =
                          'inline-flex items-center gap-1.5 rounded-full border border-[#DFD0B8]/16 bg-[#26211B] px-3.5 py-1.5 text-xs font-medium text-[#EFE6D8] hover:border-[#C5965E] hover:text-[#DDA96F] transition-colors';

                        return action.type === 'route' ? (
                          <Link
                            key={action.label}
                            to={action.to}
                            className={className}
                          >
                            <ActionIcon className="h-3.5 w-3.5 text-[#C5965E]" />
                            {action.label}
                          </Link>
                        ) : (
                          <a
                            key={action.label}
                            href={action.to}
                            onClick={scrollToContact}
                            className={className}
                          >
                            <ActionIcon className="h-3.5 w-3.5 text-[#C5965E]" />
                            {action.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
