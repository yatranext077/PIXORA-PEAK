import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowUpRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../data/faq';
import { Reveal } from './Reveal';

interface FAQProps {
  showFullPageLink?: boolean;
}

export const FAQ: React.FC<FAQProps> = ({ showFullPageLink = true }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];

  const filteredItems = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="faq"
      className="py-14 sm:py-18 bg-[#E4DDD1] text-[#23211D] border-y border-[#23211D]/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
              <HelpCircle className="h-3.5 w-3.5" />
              Frequently Asked Questions
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.15] text-[#23211D]">
              Answers to Common Questions
            </h2>
          </div>

          {showFullPageLink && (
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#23211D]/20 bg-[#F7F3EC] px-4 py-2 text-xs font-semibold text-[#23211D] hover:bg-[#23211D] hover:text-[#F7F3EC] transition-colors self-start md:self-auto"
            >
              Open Full FAQ Page
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </Reveal>

        {/* Search & Category Filter Controls */}
        <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5C554D]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(0);
              }}
              placeholder="Search questions..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-lg border border-[#23211D]/15 bg-[#F7F3EC] pl-10 pr-4 py-2 text-sm text-[#23211D] placeholder:text-[#5C554D]/70 focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenIndex(0);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#23211D] text-[#F7F3EC]'
                      : 'border border-[#23211D]/12 bg-[#F7F3EC] text-[#5C554D] hover:text-[#23211D]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 space-y-3">
          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 text-center text-sm text-[#5C554D]">
              No matching questions found.{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="font-semibold text-[#A67B48] underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delayMs={idx * 40}>
                  <div className="overflow-hidden rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] transition-colors hover:border-[#A67B48]/55">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67B48]"
                    >
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A67B48]">
                          {item.category}
                        </span>
                        <span className="mt-1 block text-base sm:text-lg font-semibold text-[#23211D]">
                          {item.question}
                        </span>
                      </div>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#23211D]/15 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 bg-[#23211D] text-[#F7F3EC]'
                            : 'bg-[#EFE9DF] text-[#23211D]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#23211D]/10 bg-[#EFE9DF]/70 px-6 py-4 text-sm sm:text-base leading-relaxed text-[#5C554D]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
