import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  User,
  LogOut,
  ChevronDown,
  NotebookPen,
  ListTodo,
} from 'lucide-react';

export default function TopScheduleBar({
  currentUser,
  meetings,
  activeMeetingId,
  onSelectMeeting,
  onOpenScheduleView,
  notifications,
  onClearNotifications,
  onOpenProfileModal,
  onLogout,
  stats,
}) {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-5 pt-4 pb-2">
      {/* Left Logo: TaskOrbit CRM */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-9 h-9 rounded-xl bg-[#121315] flex items-center justify-center shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="3.2" fill="#C5FA64" />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="font-bold text-[15px] tracking-tight text-[#121315]">TaskOrbit</div>
          <div className="text-[10px] font-medium text-neutral-400 -mt-0.5 tracking-wide">CRM</div>
        </div>
      </div>

      {/* Center Black Schedule Pill + Lime Green Timeline */}
      <div className="flex-1 max-w-4xl min-w-[320px] bg-[#121315] rounded-full p-1.5 flex items-center gap-2 shadow-[0_10px_30px_rgba(18,19,21,0.12)]">
        <span className="text-white/90 text-xs font-medium pl-4 pr-2 whitespace-nowrap hidden sm:inline">
          Your Schedule
        </span>

        {/* Date pill */}
        <button
          onClick={onOpenScheduleView}
          className="bg-[#232529] hover:bg-[#2d3035] transition text-white/90 text-xs font-medium px-3.5 py-2 rounded-full flex items-center gap-2 shrink-0 cursor-pointer"
          title="View full schedule"
        >
          <Calendar className="w-3.5 h-3.5 text-neutral-400" />
          <span>28 March</span>
        </button>

        {/* Lime-green active timeline track */}
        <div className="relative flex-1 bg-[#C5FA64] rounded-full h-10 px-3 flex items-center justify-between overflow-hidden">
          {/* Playhead line at 2:15 pm */}
          <div className="absolute left-[46%] top-0 bottom-0 flex flex-col items-center pointer-events-none z-10">
            <span className="bg-[#121315] text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-full -mt-0.5 shadow">
              2:15 pm
            </span>
            <div className="w-[1.5px] flex-1 bg-[#121315]/70" />
            <div className="w-2 h-2 rounded-full bg-[#121315] mb-0.5" />
          </div>

          {/* Interactive Meeting Nodes */}
          <div className="flex items-center justify-between w-full gap-2 z-20">
            {meetings.map((m, idx) => {
              const isActive = m.id === activeMeetingId;
              return (
                <button
                  key={m.id}
                  onClick={() => onSelectMeeting(m.id)}
                  title={`${m.clientName}: ${m.problemTitle}`}
                  className={`group flex items-center gap-2 rounded-full py-1 px-1.5 transition cursor-pointer ${
                    isActive
                      ? 'bg-[#121315]/15 ring-1 ring-[#121315]/25'
                      : 'hover:bg-[#121315]/10'
                  }`}
                >
                  <div className="relative">
                    <img
                      src={m.avatar}
                      alt={m.clientName}
                      className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    {isActive && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#121315] border-2 border-[#C5FA64]" />
                    )}
                  </div>
                  <div className="hidden md:flex items-center gap-1.5 text-[11px] font-semibold text-[#121315]">
                    {idx === 0 && <span>{m.duration}</span>}
                    {idx === 1 && (
                      <span className="inline-flex items-center gap-1 bg-white/80 px-1.5 py-0.5 rounded-full text-[10px]">
                        <span className="w-2 h-2 rounded-xs bg-emerald-500 inline-block" />
                        Meet
                      </span>
                    )}
                    <span className="opacity-80">{m.timeSlot}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expand button */}
        <button
          onClick={onOpenScheduleView}
          className="w-9 h-9 rounded-full bg-[#232529] hover:bg-[#C5FA64] hover:text-[#121315] text-white flex items-center justify-center transition shrink-0 cursor-pointer"
          title="Open Schedule & Problem Roadmap"
        >
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right Notification Bell & Interactive Profile */}
      <div className="flex items-center gap-2.5 relative shrink-0">
        <button
          onClick={() => {
            setShowNotif((prev) => !prev);
            setShowProfileMenu(false);
          }}
          className="relative w-10 h-10 rounded-full bg-white border border-black/5 shadow-xs flex items-center justify-center hover:bg-neutral-50 transition cursor-pointer"
          title="Notifications"
        >
          <Bell className="w-4 h-4 text-[#121315]" />
          {notifications.length > 0 && (
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-white" />
          )}
        </button>

        {showNotif && (
          <div className="absolute right-14 top-12 w-80 bg-white rounded-2xl shadow-xl border border-black/5 p-3 z-50">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-neutral-100">
              <span className="text-xs font-bold text-[#121315] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-lime-600" />
                Live Workspace Alerts
              </span>
              {notifications.length > 0 && (
                <button
                  onClick={onClearNotifications}
                  className="text-[11px] text-neutral-400 hover:text-[#121315] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            {notifications.length === 0 ? (
              <p className="text-xs text-neutral-400 py-4 text-center">All caught up!</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start gap-2 p-2 rounded-xl bg-neutral-50 text-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#121315]">{n.text}</p>
                      <span className="text-[10px] text-neutral-400">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Clickable Profile Avatar Button */}
        <button
          onClick={() => {
            setShowProfileMenu((prev) => !prev);
            setShowNotif(false);
          }}
          title={`${currentUser.name} — Open Profile`}
          className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full bg-white border border-black/5 shadow-xs hover:ring-2 hover:ring-[#C5FA64] transition cursor-pointer"
        >
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
        </button>

        {/* Profile Popover Menu */}
        {showProfileMenu && (
          <div className="absolute right-0 top-12 w-72 bg-white rounded-[24px] shadow-2xl border border-black/10 p-4 z-50">
            <div className="flex items-center gap-3 pb-3 border-b border-neutral-100">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-11 h-11 rounded-full object-cover border border-black/10"
              />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#121315] truncate">{currentUser.name}</div>
                <div className="text-[11px] text-neutral-500 truncate">{currentUser.role}</div>
                <div className="text-[10px] text-neutral-400 truncate">{currentUser.email}</div>
              </div>
            </div>

            {stats && (
              <div className="grid grid-cols-3 gap-1.5 my-3">
                <div className="rounded-xl bg-[#F6F7F9] p-2 text-center">
                  <NotebookPen className="w-3.5 h-3.5 text-[#121315] mx-auto mb-0.5" />
                  <div className="text-xs font-bold text-[#121315]">{stats.notesCount}</div>
                  <div className="text-[9.5px] text-neutral-400">Notes</div>
                </div>
                <div className="rounded-xl bg-[#C5FA64]/35 p-2 text-center">
                  <Sparkles className="w-3.5 h-3.5 text-[#121315] mx-auto mb-0.5" />
                  <div className="text-xs font-bold text-[#121315]">{stats.reportsCount}</div>
                  <div className="text-[9.5px] text-neutral-600">Reports</div>
                </div>
                <div className="rounded-xl bg-[#F6F7F9] p-2 text-center">
                  <ListTodo className="w-3.5 h-3.5 text-[#121315] mx-auto mb-0.5" />
                  <div className="text-xs font-bold text-[#121315]">{stats.wonCount}</div>
                  <div className="text-[9.5px] text-neutral-400">Won</div>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  onOpenProfileModal();
                }}
                className="w-full py-2 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#121315] text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>View & Edit Profile</span>
              </button>

              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  onLogout();
                }}
                className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out (Switch Account)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
