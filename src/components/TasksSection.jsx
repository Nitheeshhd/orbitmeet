import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  FileText,
  Flame,
  Mail,
  Phone,
  Search,
  SlidersHorizontal,
  Video,
  CheckCircle2,
} from 'lucide-react';

const TASK_FILTERS = ['All', 'Hot', 'Due Today', 'Overdue', 'Completed'];

export default function TasksSection({
  tasks,
  onUpdateTaskStatus,
  onJoinMeetingFromTask,
  onOpenTaskReport,
}) {
  const [filter, setFilter] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filteredTasks = tasks
    .filter((t) => {
      if (filter === 'All') return true;
      if (filter === 'Hot') return t.priority === 'Hot';
      if (filter === 'Completed') return t.status === 'Completed' || t.status === 'Resolved';
      return t.bucket === filter;
    })
    .filter((t) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        t.contactName.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        (t.subtitle && t.subtitle.toLowerCase().includes(q))
      );
    });

  return (
    <section>
      {/* Header & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-3">
          <h2 className="text-[19px] font-bold tracking-tight text-[#121315]">Your Days Tasks</h2>
          <span className="text-xs font-semibold text-neutral-500 border-b border-neutral-300 pb-0.5">
            {tasks.length} Tasks
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {searchOpen ? (
            <div className="flex items-center bg-white rounded-full px-3 py-1.5 border border-black/10">
              <Search className="w-3.5 h-3.5 text-neutral-400 mr-1.5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter tasks..."
                autoFocus
                className="text-xs outline-none w-32 bg-transparent"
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
              title="Search tasks"
            >
              <Search className="w-3.5 h-3.5 text-[#121315]" />
            </button>
          )}

          <button
            onClick={() => setFilter('All')}
            className="w-8 h-8 rounded-full bg-white border border-black/5 flex items-center justify-center hover:bg-neutral-100 transition cursor-pointer"
            title="Reset filter"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#121315]" />
          </button>

          {TASK_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition flex items-center gap-1 cursor-pointer ${
                  active
                    ? 'bg-white text-[#121315] shadow-xs ring-1 ring-black/10 font-semibold'
                    : 'bg-white/60 text-neutral-500 hover:bg-white hover:text-[#121315]'
                }`}
              >
                {item === 'Hot' && <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />}
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Task Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {filteredTasks.map((task) => {
          const isLime = task.featured;
          const isDone = task.status === 'Completed' || task.status === 'Resolved';

          return (
            <div
              key={task.id}
              className={`rounded-[24px] p-4 transition-all flex flex-col justify-between min-h-[218px] border ${
                isLime
                  ? 'bg-[#C5FA64] border-[#b4ea52] shadow-[0_10px_28px_rgba(197,250,100,0.35)]'
                  : 'bg-white border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]'
              }`}
            >
              {/* Top Row: Contact + Bell + Arrow */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={task.avatar}
                    alt={task.contactName}
                    className="w-9 h-9 rounded-full object-cover border border-white shadow-2xs shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-[#121315] truncate">
                      {task.contactName}
                    </div>
                    <div
                      className={`text-[10.5px] truncate ${
                        isLime ? 'text-[#121315]/70' : 'text-neutral-400'
                      }`}
                    >
                      {task.contactRole}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => onOpenTaskReport(task)}
                    title="View linked problem & summary"
                    className={`relative w-7 h-7 rounded-full flex items-center justify-center transition cursor-pointer ${
                      isLime ? 'hover:bg-black/10' : 'hover:bg-neutral-100'
                    }`}
                  >
                    <Bell className="w-3.5 h-3.5 text-[#121315]" />
                    {task.priority === 'Hot' && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-orange-500" />
                    )}
                  </button>
                  <button
                    onClick={() => onJoinMeetingFromTask(task)}
                    title="Open in Meeting & Notes panel"
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition cursor-pointer ${
                      isLime ? 'hover:bg-black/10' : 'hover:bg-neutral-100'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4 text-[#121315]" />
                  </button>
                </div>
              </div>

              {/* Center Content */}
              <div className="my-4">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isLime ? 'bg-white/75' : 'bg-neutral-100'
                    }`}
                  >
                    {task.type === 'meeting' ? (
                      <Video className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <FileText className="w-4 h-4 text-neutral-600" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-[16px] font-bold tracking-tight text-[#121315] leading-tight ${
                        isDone ? 'line-through opacity-60' : ''
                      }`}
                    >
                      {task.title}
                    </div>
                    {task.subtitle && (
                      <div
                        className={`text-[11px] font-medium truncate mt-0.5 ${
                          isLime ? 'text-[#121315]/75' : 'text-neutral-500'
                        }`}
                      >
                        {task.subtitle}
                      </div>
                    )}
                  </div>
                </div>

                {/* Date or Amount */}
                <div className="mt-2.5 pl-10 text-[11.5px] font-medium text-[#121315]/80 flex items-center gap-2">
                  {task.dateLabel && (
                    <>
                      <span className="flex -space-x-1.5">
                        <img
                          src={task.avatar}
                          alt=""
                          className="w-4 h-4 rounded-full object-cover ring-1 ring-white"
                        />
                        <span className="w-4 h-4 rounded-full bg-[#121315] text-white text-[8px] flex items-center justify-center ring-1 ring-white">
                          A
                        </span>
                      </span>
                      <span>{task.dateLabel}</span>
                    </>
                  )}
                  {task.amount && (
                    <span>
                      Amount <strong className="font-bold text-[#121315]">{task.amount}</strong>
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Status & Action Controls */}
              <div>
                <div
                  className={`text-[10px] font-medium mb-1.5 ${
                    isLime ? 'text-[#121315]/70' : 'text-neutral-400'
                  }`}
                >
                  Status
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`relative flex items-center gap-1.5 px-3 py-2 rounded-full text-[11.5px] font-semibold flex-1 ${
                      isLime
                        ? 'bg-[#B1EA4A] text-[#121315]'
                        : 'bg-[#F5F6F8] text-[#121315]'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    ) : task.type === 'meeting' ? (
                      <Phone className="w-3 h-3 shrink-0" />
                    ) : (
                      <img
                        src={task.avatar}
                        alt=""
                        className="w-4 h-4 rounded-full object-cover shrink-0"
                      />
                    )}
                    <select
                      value={task.status}
                      onChange={(e) => onUpdateTaskStatus(task.id, e.target.value)}
                      className="bg-transparent outline-none appearance-none pr-4 w-full cursor-pointer text-[11.5px] font-semibold"
                    >
                      {task.statusOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 pointer-events-none opacity-70" />
                  </div>

                  {task.type === 'meeting' && (
                    <button
                      onClick={() => onOpenTaskReport(task)}
                      title="Open Notes & Summary"
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition shrink-0 cursor-pointer ${
                        isLime
                          ? 'border-black/15 hover:bg-black/10 text-[#121315]'
                          : 'border-black/10 hover:bg-neutral-100 text-[#121315]'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    onClick={() => onJoinMeetingFromTask(task)}
                    title={task.type === 'meeting' ? 'Join Meeting & Activate Notes' : 'Open Meeting Context'}
                    className="w-9 h-9 rounded-full bg-[#121315] hover:bg-neutral-800 text-white flex items-center justify-center transition shrink-0 cursor-pointer shadow-sm"
                  >
                    {task.type === 'meeting' ? (
                      <Video className="w-3.5 h-3.5" />
                    ) : (
                      <Mail className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
