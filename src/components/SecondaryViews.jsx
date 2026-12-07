import React from 'react';
import {
  Sparkles,
  Video,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  FileText,
} from 'lucide-react';

export function ProblemsSolverView({ leads, onInspectLead, onStartMeetingForLead }) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-[24px] p-5 border border-black/[0.04] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-full bg-[#C5FA64] text-[#121315] text-[11px] font-bold">
            Active Problem-Solving Hub
          </span>
          <h2 className="text-xl font-bold text-[#121315] mt-2">
            Current Industry & Enterprise Problems
          </h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Select any live problem to jump into a Google Meet call, activate live notes, and synthesize a 1-touch action report.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {leads.map((lead) => (
          <div
            key={lead.id}
            className="bg-white rounded-[24px] p-5 border border-black/[0.04] shadow-xs flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={lead.avatar}
                    alt={lead.name}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-bold text-[#121315]">{lead.problemTag}</div>
                    <div className="text-xs text-neutral-400">
                      {lead.name} · {lead.role}
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 text-[11px] font-bold shrink-0">
                  {lead.estimatedImpact}
                </span>
              </div>

              <div className="mt-3 p-3 rounded-2xl bg-[#F6F7F9] text-xs text-neutral-700 leading-relaxed">
                <strong className="text-[#121315]">Problem:</strong> {lead.problemSummary}
              </div>

              <div className="mt-2 p-3 rounded-2xl bg-[#C5FA64]/25 border border-[#C5FA64]/60 text-xs text-[#121315] leading-relaxed">
                <strong>Dashboard Solution:</strong> {lead.solutionPlan}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onStartMeetingForLead(lead)}
                className="flex-1 py-2 rounded-full bg-[#121315] hover:bg-neutral-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Video className="w-3.5 h-3.5 text-[#C5FA64]" />
                <span>Open Meet & Notes</span>
              </button>
              <button
                onClick={() => onInspectLead(lead)}
                className="px-4 py-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-[#121315] flex items-center gap-1 cursor-pointer"
              >
                <span>Playbook</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReportsArchiveView({ reports, onOpenFullReport, onSelectMeeting }) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-[24px] p-5 border border-black/[0.04] shadow-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-lime-600" />
          <h2 className="text-xl font-bold text-[#121315]">1-Touch Meeting Reports Archive</h2>
        </div>
        <p className="text-xs text-neutral-500 mt-1">
          Every report summarized in one touch from your active meeting notes is stored here for instant follow-up.
        </p>
      </div>

      {reports.length === 0 ? (
        <div className="bg-white rounded-[24px] p-10 text-center border border-black/[0.04]">
          <FileText className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
          <div className="text-sm font-bold text-[#121315]">No Summarized Reports Yet</div>
          <p className="text-xs text-neutral-400 mt-1">
            Click the lime-green "1-Touch Summary" button in the right-hand Meeting Panel to generate your first report.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reports.map((rep) => (
            <div
              key={rep.id}
              className="bg-white rounded-[24px] p-5 border border-black/[0.04] shadow-xs flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#C5FA64] text-[#121315] text-[11px] font-bold">
                    {rep.alignmentScore}% Aligned
                  </span>
                  <span className="text-[11px] text-neutral-400">{rep.generatedAt}</span>
                </div>
                <h3 className="text-base font-bold text-[#121315]">{rep.title}</h3>
                <p className="text-xs text-neutral-400">
                  {rep.clientName} · {rep.problemTitle}
                </p>
                <p className="text-xs text-neutral-600 mt-2.5 line-clamp-3 leading-relaxed">
                  {rep.executiveSummary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                <span className="text-[11px] font-semibold text-neutral-500">
                  {rep.actionItems.length} Action Items
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectMeeting(rep.meetingId)}
                    className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold cursor-pointer"
                  >
                    Open Call
                  </button>
                  <button
                    onClick={() => onOpenFullReport(rep)}
                    className="px-3.5 py-1.5 rounded-full bg-[#121315] hover:bg-neutral-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Report</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ScheduleRoadmapView({ meetings, activeMeetingId, onSelectMeeting }) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-[24px] p-5 border border-black/[0.04] shadow-xs">
        <h2 className="text-xl font-bold text-[#121315]">Today's Meeting & Resolution Schedule</h2>
        <p className="text-xs text-neutral-500 mt-1">
          28 March · Click any scheduled call to load its live video feed, documents, and active notes.
        </p>
      </div>

      <div className="space-y-3">
        {meetings.map((m) => {
          const isActive = m.id === activeMeetingId;
          return (
            <div
              key={m.id}
              onClick={() => onSelectMeeting(m.id)}
              className={`rounded-[24px] p-5 border transition cursor-pointer flex flex-wrap items-center justify-between gap-4 ${
                isActive
                  ? 'bg-[#C5FA64] border-[#b0e64f] shadow-md'
                  : 'bg-white border-black/[0.04] hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={m.avatar}
                  alt={m.clientName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#121315]">{m.title}</span>
                    {isActive && (
                      <span className="px-2 py-0.5 rounded-full bg-[#121315] text-white text-[10px] font-bold">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#121315]/70">
                    {m.clientName} ({m.clientRole})
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[11px] font-semibold text-[#121315]/80">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {m.timeSlot} ({m.duration})
                    </span>
                    <span className="flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> {m.problemTitle}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/80 text-[#121315] text-xs font-semibold">
                  {m.notes.length} Notes
                </span>
                <span className="px-3.5 py-2 rounded-full bg-[#121315] text-white text-xs font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5FA64]" />
                  <span>Load Meeting</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
