import React, { useState } from 'react';
import { ArrowUpRight, Flame, Search, SlidersHorizontal, Video } from 'lucide-react';

const INTEREST_FILTERS = [
  'All',
  'Hot Client',
  'Great interest',
  'Medium interest',
  'Low interest',
  'Non interest',
];

function HeatDots({ heat }) {
  return (
    <div className="flex items-center gap-1" title={`Urgency & Interest: ${heat}/5`}>
      {[1, 2, 3, 4, 5].map((dot) => {
        let color = 'bg-neutral-200';
        if (dot <= heat) {
          if (heat >= 5) color = dot <= 3 ? 'bg-orange-500' : 'bg-[#84CC16]';
          else if (heat === 4) color = dot <= 2 ? 'bg-orange-500' : 'bg-[#84CC16]';
          else if (heat === 3) color = dot <= 2 ? 'bg-orange-400' : 'bg-amber-400';
          else color = 'bg-neutral-400';
        }
        return <span key={dot} className={`w-2 h-2 rounded-full ${color}`} />;
      })}
    </div>
  );
}

export default function LeadsProblemsSection({
  leads,
  onInspectLead,
  onStartMeetingForLead,
}) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sortByHeat, setSortByHeat] = useState(false);

  const filtered = leads
    .filter((l) => (selectedFilter === 'All' ? true : l.interest === selectedFilter))
    .filter((l) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        l.name.toLowerCase().includes(q) ||
        l.role.toLowerCase().includes(q) ||
        l.problemTag.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => (sortByHeat ? b.heat - a.heat : 0));

  return (
    <section>
      {/* Section Header & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-3">
          <h2 className="text-[19px] font-bold tracking-tight text-[#121315]">New Leads</h2>
          <span className="text-xs font-semibold text-neutral-500 border-b border-neutral-300 pb-0.5">
            {leads.length} Leads · Active Problems
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {searchOpen ? (
            <div className="flex items-center bg-white rounded-full px-3 py-1.5 border border-black/10 shadow-2xs">
              <Search className="w-3.5 h-3.5 text-neutral-400 mr-1.5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search leads or problems..."
                autoFocus
                className="text-xs outline-none w-36 bg-transparent"
              />
              <button
                onClick={() => {
                  setQuery('');
                  setSearchOpen(false);
                }}
                className="text-[10px] text-neutral-400 hover:text-black ml-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="w-8 h-8 rounded-full bg-white border border-black/5 flex items-center justify-center hover:bg-neutral-100 transition cursor-pointer"
              title="Search leads & problems"
            >
              <Search className="w-3.5 h-3.5 text-[#121315]" />
            </button>
          )}

          <button
            onClick={() => setSortByHeat((prev) => !prev)}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
              sortByHeat
                ? 'bg-[#121315] text-white border-[#121315]'
                : 'bg-white text-[#121315] border-black/5 hover:bg-neutral-100'
            }`}
            title="Sort by problem urgency"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {INTEREST_FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition flex items-center gap-1 cursor-pointer ${
                  active
                    ? 'bg-white text-[#121315] shadow-xs ring-1 ring-black/10 font-semibold'
                    : 'bg-white/60 text-neutral-500 hover:bg-white hover:text-[#121315]'
                }`}
              >
                {filter === 'Hot Client' && <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />}
                <span>{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Scroll / Grid of Lead & Current Problem Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {filtered.slice(0, 4).map((lead) => (
          <div
            key={lead.id}
            onClick={() => onInspectLead(lead)}
            className="group bg-white rounded-[22px] p-4 border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Card Top: Avatar + Expand Arrow */}
              <div className="flex items-start justify-between mb-3">
                <img
                  src={lead.avatar}
                  alt={lead.name}
                  className="w-11 h-11 rounded-full object-cover border border-black/5"
                />
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onStartMeetingForLead(lead);
                    }}
                    title="Jump into meeting & notes for this problem"
                    className="opacity-0 group-hover:opacity-100 transition px-2 py-1 rounded-full bg-[#C5FA64] text-[#121315] text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Video className="w-3 h-3" />
                    Meet
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectLead(lead);
                    }}
                    title="Inspect problem & AI solution plan"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-neutral-400 group-hover:bg-neutral-100 group-hover:text-[#121315] transition cursor-pointer"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-[15px] font-bold text-[#121315] leading-snug">{lead.name}</h3>
              <p className="text-[11px] text-neutral-400 font-medium mt-0.5 truncate">{lead.role}</p>

              {/* Current Problem Pill */}
              <div className="mt-2.5 px-2.5 py-1.5 rounded-xl bg-[#F6F7F9] border border-black/[0.03]">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Current Problem
                </div>
                <div className="text-[11.5px] font-semibold text-[#121315] truncate mt-0.5">
                  {lead.problemTag}
                </div>
              </div>
            </div>

            {/* Bottom: Source & Interest Dots */}
            <div className="mt-3.5 pt-2.5 border-t border-neutral-100 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] text-neutral-400 mb-1">Source</div>
                <div className="flex flex-wrap gap-1">
                  {lead.sources.map((src) => (
                    <span
                      key={src}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-neutral-500 mb-1.5">
                  {lead.interest === 'Hot Client' && (
                    <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />
                  )}
                  <span>{lead.interest}</span>
                </div>
                <HeatDots heat={lead.heat} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-[22px] p-8 text-center text-xs text-neutral-400 border border-black/5">
          No leads match this filter. Try selecting "All" or clearing search.
        </div>
      )}
    </section>
  );
}
