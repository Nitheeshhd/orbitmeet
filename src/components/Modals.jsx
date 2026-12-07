import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Download,
  Copy,
  Check,
  Video,
  AlertTriangle,
  CheckCircle2,
  FileText,
  ListTodo,
  Plus,
} from 'lucide-react';

export function FullReportModal({ report, onClose, onPushAllActions }) {
  const [copied, setCopied] = useState(false);
  if (!report) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(report.markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([report.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-report.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[28px] max-w-2xl w-full max-h-[88vh] overflow-hidden shadow-2xl border border-black/10 flex flex-col">
        {/* Top Header */}
        <div className="bg-[#121315] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#C5FA64] text-[#121315] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold">{report.title}</div>
              <div className="text-[11px] text-neutral-400">
                {report.clientName} · {report.clientRole} · Generated {report.generatedAt}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#C5FA64] text-[#121315] text-xs font-bold">
              {report.alignmentScore}% Problem Alignment
            </span>
            <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-xs font-semibold">
              {report.noteCount} Notes Synthesized
            </span>
            <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold">
              {report.problemTitle}
            </span>
          </div>

          <div className="rounded-2xl bg-[#F6F7F9] p-4 border border-black/5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Executive Summary
            </h4>
            <p className="text-sm text-[#121315] leading-relaxed">{report.executiveSummary}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-orange-50/60 border border-orange-200/60 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Current Problems Diagnosed
              </h4>
              <ul className="space-y-1.5 text-xs text-neutral-700">
                {report.keyFindings.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-lime-50/70 border border-lime-300/60 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-lime-800 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Agreed Solution & Targets
              </h4>
              <ul className="space-y-1.5 text-xs text-neutral-700">
                {report.resolutionPlan.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-600 mt-1.5 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
                {report.metricTargets.map((m, i) => (
                  <li key={`m-${i}`} className="flex items-start gap-2 font-semibold text-[#121315]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#121315] mt-1.5 shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Action Items ({report.actionItems.length})
              </h4>
              <button
                onClick={() => onPushAllActions(report)}
                className="px-3 py-1 rounded-full bg-[#121315] hover:bg-neutral-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ListTodo className="w-3.5 h-3.5 text-[#C5FA64]" />
                <span>Sync All to Dashboard Tasks</span>
              </button>
            </div>
            <div className="space-y-2">
              {report.actionItems.map((act) => (
                <div
                  key={act.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-black/5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-[#121315]">{act.text}</div>
                    <div className="text-neutral-400 mt-0.5">Owner: {act.owner}</div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      act.pushed
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-neutral-200 text-neutral-700'
                    }`}
                  >
                    {act.pushed ? 'Synced ✓' : act.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-neutral-50 border-t border-black/5 flex flex-wrap items-center justify-end gap-2">
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-full bg-white border border-black/10 hover:bg-neutral-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Markdown' : 'Copy Markdown'}</span>
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded-full bg-[#C5FA64] hover:bg-[#b6ec50] text-[#121315] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .md Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProblemDetailModal({ lead, onClose, onLaunchMeeting, onCreateTaskFromProblem }) {
  if (!lead) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[28px] max-w-lg w-full overflow-hidden shadow-2xl border border-black/10">
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <img
                src={lead.avatar}
                alt={lead.name}
                className="w-12 h-12 rounded-full object-cover border border-black/10"
              />
              <div>
                <h3 className="text-lg font-bold text-[#121315]">{lead.name}</h3>
                <p className="text-xs text-neutral-500">{lead.role}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl bg-orange-50 border border-orange-200/70 p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                  Critical Current Problem
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white text-orange-700 text-[10px] font-bold">
                  {lead.estimatedImpact}
                </span>
              </div>
              <div className="text-sm font-bold text-[#121315]">{lead.problemTag}</div>
              <p className="text-xs text-neutral-700 mt-1 leading-relaxed">{lead.problemSummary}</p>
            </div>

            <div className="rounded-2xl bg-[#C5FA64]/35 border border-[#C5FA64] p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#121315] mb-1">
                Dashboard Solution Playbook
              </div>
              <p className="text-xs text-[#121315] leading-relaxed">{lead.solutionPlan}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                onLaunchMeeting(lead);
                onClose();
              }}
              className="flex-1 py-2.5 px-4 rounded-full bg-[#121315] hover:bg-neutral-800 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Video className="w-4 h-4 text-[#C5FA64]" />
              <span>Join Meet & Activate Notes</span>
            </button>
            <button
              onClick={() => {
                onCreateTaskFromProblem(lead);
                onClose();
              }}
              className="py-2.5 px-4 rounded-full bg-[#C5FA64] hover:bg-[#b5ee50] text-[#121315] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Fix Task</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewTaskModal({ open, onClose, onAddTask, meetings }) {
  const [title, setTitle] = useState('');
  const [contactName, setContactName] = useState('David Thompson');
  const [contactRole, setContactRole] = useState('CEO at Innovatek');
  const [subtitle, setSubtitle] = useState('');
  const [priority, setPriority] = useState('Hot');
  const [type, setType] = useState('meeting');
  const [amount, setAmount] = useState('');

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const matchedMeeting = meetings.find((m) => m.clientName === contactName) || meetings[0];
    onAddTask({
      id: `task-${Date.now()}`,
      contactName,
      contactRole,
      avatar: matchedMeeting.avatar,
      type,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Problem Resolution Action',
      dateLabel: type === 'meeting' ? '28.03.2026 at 5 pm' : undefined,
      amount: type === 'proposal' ? amount || '$15,000' : undefined,
      status: type === 'meeting' ? 'Call scheduled' : 'Waiting Proposal',
      statusOptions: ['In Meeting', 'Call scheduled', 'Waiting Proposal', 'Completed'],
      priority,
      bucket: 'Due Today',
      featured: false,
      meetingId: matchedMeeting.id,
    });
    setTitle('');
    setSubtitle('');
    setAmount('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-black/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-[#121315]">+ New Problem-Solving Task</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-neutral-600 mb-1">Task Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Deploy LLM Cost Caching or Google Meet Call"
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none focus:border-black"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold text-neutral-600 mb-1">Stakeholder</label>
              <select
                value={contactName}
                onChange={(e) => {
                  const name = e.target.value;
                  setContactName(name);
                  const m = meetings.find((x) => x.clientName === name);
                  if (m) setContactRole(m.clientRole);
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none"
              >
                {meetings.map((m) => (
                  <option key={m.id} value={m.clientName}>
                    {m.clientName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-neutral-600 mb-1">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none"
              >
                <option value="meeting">Google Meet Call</option>
                <option value="proposal">Proposal / Fix</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-neutral-600 mb-1">Problem / Goal Tag</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g., Reduce security incidents by 50%"
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none focus:border-black"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold text-neutral-600 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none"
              >
                <option value="Hot">Hot</option>
                <option value="Normal">Normal</option>
              </select>
            </div>
            {type === 'proposal' && (
              <div>
                <label className="block font-semibold text-neutral-600 mb-1">Deal Value</label>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="$20,000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2.5 rounded-full bg-[#121315] hover:bg-neutral-800 text-white font-bold cursor-pointer"
          >
            Add Task to Board
          </button>
        </form>
      </div>
    </div>
  );
}

export function DocumentPreviewModal({ doc, onClose }) {
  if (!doc) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-black/10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#121315] text-[#C5FA64] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#121315]">{doc.name}</h3>
              <p className="text-[11px] text-neutral-400">
                {doc.type} · {doc.pages}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-neutral-700 leading-relaxed bg-neutral-50 rounded-2xl p-3.5 border border-black/5">
          {doc.summary}
        </p>

        <div className="mt-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
            Key Extracted Clauses
          </div>
          <ul className="space-y-1.5">
            {doc.highlights.map((h, i) => (
              <li key={i} className="text-xs text-[#121315] flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] mt-1.5 shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ProfileModal({ open, user, onClose, onSaveProfile, onLogout }) {
  const [name, setName] = useState(user?.name || '');
  const [role, setRole] = useState(user?.role || '');
  const [email, setEmail] = useState(user?.email || '');

  React.useEffect(() => {
    if (user) {
      setName(user.name || '');
      setRole(user.role || '');
      setEmail(user.email || '');
    }
  }, [user, open]);

  if (!open || !user) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveProfile({
      ...user,
      name: name.trim(),
      role: role.trim() || 'Workspace Member',
      email: email.trim() || user.email,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[28px] max-w-md w-full overflow-hidden shadow-2xl border border-black/10">
        <div className="bg-[#121315] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#C5FA64]"
            />
            <div>
              <h3 className="text-base font-bold">{user.name}</h3>
              <p className="text-[11px] text-[#C5FA64] font-medium">{user.role}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-neutral-600 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block font-semibold text-neutral-600 mb-1">Role / Title</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block font-semibold text-neutral-600 mb-1">Work Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-black/10 outline-none focus:border-black"
            />
          </div>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-full bg-[#121315] hover:bg-neutral-800 text-white font-bold cursor-pointer"
            >
              Save Profile
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="px-4 py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
