import React, { useState, useEffect } from 'react';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  PhoneOff,
  Maximize2,
  X,
  Pencil,
  Download,
  FileText,
  Sparkles,
  Plus,
  NotebookPen,
  Check,
  Copy,
  ListTodo,
  Trash2,
  Radio,
  ArrowUpRight,
} from 'lucide-react';

const NOTE_CATEGORIES = [
  { id: 'Problem', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30', dot: 'bg-orange-400' },
  { id: 'Decision', color: 'bg-[#C5FA64]/20 text-[#C5FA64] border-[#C5FA64]/30', dot: 'bg-[#C5FA64]' },
  { id: 'Metric', color: 'bg-sky-500/20 text-sky-300 border-sky-500/30', dot: 'bg-sky-400' },
  { id: 'Action', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', dot: 'bg-emerald-400' },
  { id: 'Risk', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30', dot: 'bg-rose-400' },
];

export default function MeetingNotesPanel({
  meeting,
  inMeeting,
  onToggleInMeeting,
  notesActivated,
  onToggleNotesActivated,
  activeTab,
  onChangeTab,
  onAddNote,
  onDeleteNote,
  onSimulateNote,
  onUpdateGoal,
  onSummarizeReport,
  isSummarizing,
  latestReport,
  onPushActionToTask,
  onPushAllActions,
  onOpenFullReport,
  onOpenDocument,
  onExpandVideoModal,
}) {
  const [camOn, setCamOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [noteInput, setNoteInput] = useState('');
  const [noteCategory, setNoteCategory] = useState('Problem');
  const [speaker, setSpeaker] = useState('Alex Rivera');
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState(meeting.goal);
  const [elapsedSec, setElapsedSec] = useState(135); // 02:15
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setGoalDraft(meeting.goal);
    setSpeaker(meeting.clientName);
  }, [meeting.id, meeting.goal, meeting.clientName]);

  useEffect(() => {
    if (!inMeeting) return;
    const timer = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [inMeeting]);

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSubmitNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    onAddNote(meeting.id, {
      text: noteInput.trim(),
      category: noteCategory,
      speaker,
      time: formatTimer(elapsedSec),
    });
    setNoteInput('');
  };

  const handleSaveGoal = () => {
    onUpdateGoal(meeting.id, goalDraft.trim() || meeting.goal);
    setEditingGoal(false);
  };

  const handleCopyMarkdown = () => {
    if (!latestReport) return;
    navigator.clipboard?.writeText(latestReport.markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <aside className="w-full lg:w-[345px] xl:w-[365px] shrink-0 flex flex-col">
      <div className="bg-[#121315] rounded-[30px] overflow-hidden shadow-[0_24px_60px_rgba(18,19,21,0.22)] border border-black/10 flex flex-col">
        {/* TOP VIDEO CALL CARD (matches screenshot) */}
        <div className="relative h-[240px] w-full bg-[#1C1E22] overflow-hidden">
          {inMeeting && camOn ? (
            <img
              src={meeting.videoPortrait}
              alt={meeting.clientName}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1f2126] to-[#121315] text-white/80 p-4 text-center">
              <img
                src={meeting.avatar}
                alt={meeting.clientName}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#C5FA64] mb-2.5"
              />
              <div className="text-sm font-bold">{meeting.clientName}</div>
              <div className="text-[11px] text-neutral-400">
                {inMeeting ? 'Camera paused · Audio connected' : 'Meeting paused · Click Join to resume'}
              </div>
            </div>
          )}

          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/35 pointer-events-none" />

          {/* Top Left: Google Meet badge + Live status */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm">
              <Video className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold flex items-center gap-1.5 border border-white/10">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  inMeeting ? 'bg-[#C5FA64] animate-pulse' : 'bg-neutral-400'
                }`}
              />
              <span>{inMeeting ? `LIVE · ${formatTimer(elapsedSec)}` : 'STANDBY'}</span>
            </div>
          </div>

          {/* Top Right: Expand & End/Minimize */}
          <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
            <button
              onClick={onExpandVideoModal}
              title="Expand meeting & problem briefing"
              className="w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md text-white flex items-center justify-center transition cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onToggleInMeeting}
              title={inMeeting ? 'Leave call' : 'Rejoin call'}
              className="w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Client Name & Problem Overlay */}
          <div className="absolute bottom-14 left-4 right-4 flex items-end justify-between pointer-events-none">
            <div>
              <div className="text-white font-bold text-sm drop-shadow">{meeting.clientName}</div>
              <div className="text-white/75 text-[10.5px] drop-shadow truncate max-w-[230px]">
                {meeting.problemTitle}
              </div>
            </div>
            {notesActivated && (
              <span className="px-2 py-0.5 rounded-full bg-[#C5FA64] text-[#121315] text-[9.5px] font-bold shadow">
                NOTES ON
              </span>
            )}
          </div>

          {/* Bottom Floating Call Control Bar */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-black/45 backdrop-blur-xl border border-white/15">
            <button
              onClick={() => setCamOn((v) => !v)}
              title={camOn ? 'Turn off camera' : 'Turn on camera'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer ${
                camOn ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-white text-[#121315]'
              }`}
            >
              {camOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMicOn((v) => !v)}
              title={micOn ? 'Mute microphone' : 'Unmute microphone'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer ${
                micOn ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-white text-[#121315]'
              }`}
            >
              {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setSpeakerOn((v) => !v)}
              title={speakerOn ? 'Mute audio' : 'Unmute audio'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer ${
                speakerOn ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-white text-[#121315]'
              }`}
            >
              {speakerOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Activate Notes Quick Toggle right on the call bar! */}
            <button
              onClick={onToggleNotesActivated}
              title={notesActivated ? 'Notes section activated' : 'Activate Notes Section'}
              className={`h-9 px-3 rounded-full flex items-center gap-1.5 text-[11px] font-bold transition cursor-pointer ${
                notesActivated
                  ? 'bg-[#C5FA64] text-[#121315] shadow-md'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <NotebookPen className="w-3.5 h-3.5" />
              <span>{notesActivated ? 'Notes On' : 'Notes'}</span>
            </button>

            <button
              onClick={onToggleInMeeting}
              title={inMeeting ? 'End call' : 'Join call'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer ${
                inMeeting
                  ? 'bg-[#FF4D4F] hover:bg-red-600 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white'
              }`}
            >
              {inMeeting ? <PhoneOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* BOTTOM DARK SUMMARY & ACTIVE NOTES DRAWER */}
        <div className="p-4 text-white flex flex-col gap-3.5">
          {/* Header Row: Mode Switcher + 1-Touch Summarize Report CTA */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 bg-[#1D1F23] p-1 rounded-full border border-white/5">
              <button
                onClick={() => {
                  if (!notesActivated) onToggleNotesActivated();
                  onChangeTab('notes');
                }}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'notes' && notesActivated
                    ? 'bg-white text-[#121315]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <NotebookPen className="w-3 h-3" />
                <span>Notes</span>
                <span className="text-[10px] opacity-70">({meeting.notes.length})</span>
              </button>
              <button
                onClick={() => onChangeTab('summary')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition flex items-center gap-1 cursor-pointer ${
                  activeTab === 'summary'
                    ? 'bg-white text-[#121315]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>Summary</span>
              </button>
            </div>

            {/* ONE-TOUCH SUMMARIZE REPORT BUTTON */}
            <button
              onClick={onSummarizeReport}
              disabled={isSummarizing}
              title="Summarize the whole meeting report in one touch"
              className="px-3 py-1.5 rounded-full bg-[#C5FA64] hover:bg-[#b5ee50] active:scale-95 text-[#121315] text-[11px] font-bold flex items-center gap-1.5 transition shadow-[0_0_20px_rgba(197,250,100,0.28)] cursor-pointer disabled:opacity-60"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isSummarizing ? 'animate-spin' : ''}`} />
              <span>{isSummarizing ? 'Summarizing...' : '1-Touch Summary'}</span>
            </button>
          </div>

          {/* ACTIVATE NOTES BANNER IF USER HASN'T ACTIVATED NOTES YET */}
          {!notesActivated && activeTab === 'notes' && (
            <div className="rounded-2xl bg-[#1A1C20] border border-white/10 p-4 text-center">
              <div className="w-10 h-10 rounded-full bg-[#C5FA64]/15 text-[#C5FA64] flex items-center justify-center mx-auto mb-2">
                <NotebookPen className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold text-white">Meeting Notes Section Paused</div>
              <p className="text-[11px] text-neutral-400 mt-1 mb-3">
                Activate live notes while in the meeting to capture blockers, decisions, and generate a 1-touch report.
              </p>
              <button
                onClick={onToggleNotesActivated}
                className="w-full py-2 rounded-full bg-[#C5FA64] hover:bg-[#b7ee52] text-[#121315] text-xs font-bold transition cursor-pointer"
              >
                Activate Meeting Notes
              </button>
            </div>
          )}

          {/* ACTIVE LIVE NOTES SECTION */}
          {notesActivated && activeTab === 'notes' && (
            <>
              {/* Live Note Capture Box */}
              <form
                onSubmit={handleSubmitNote}
                className="rounded-2xl bg-[#1A1C20] border border-white/10 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#C5FA64]">
                    <span className="relative w-2 h-2 rounded-full bg-[#C5FA64] live-pulse" />
                    <span>LIVE NOTES ACTIVE</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSimulateNote(meeting.id)}
                    className="text-[10px] font-semibold text-neutral-300 hover:text-[#C5FA64] flex items-center gap-1 bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded-full transition cursor-pointer"
                    title="Simulate capturing a live meeting point"
                  >
                    <Radio className="w-2.5 h-2.5" />
                    <span>+ Capture Live</span>
                  </button>
                </div>

                <textarea
                  rows={2}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmitNote(e);
                    }
                  }}
                  placeholder={`Note what ${meeting.clientName} says... (Enter to log)`}
                  className="w-full bg-[#121315] text-white placeholder:text-neutral-500 text-xs rounded-xl p-2.5 outline-none border border-white/5 focus:border-[#C5FA64]/50 resize-none"
                />

                {/* Category Tags + Submit */}
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1">
                    {NOTE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setNoteCategory(cat.id)}
                        className={`px-2 py-0.5 rounded-full text-[9.5px] font-semibold border transition cursor-pointer ${
                          noteCategory === cat.id
                            ? cat.color
                            : 'border-white/10 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {cat.id}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="w-7 h-7 rounded-full bg-[#C5FA64] text-[#121315] flex items-center justify-center hover:scale-105 transition shrink-0 cursor-pointer"
                    title="Add note"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Vertical Glowing Timeline of Meeting Notes (matches screenshot 3:15 / 2:46) */}
              <div className="max-h-[210px] overflow-y-auto custom-dark-scrollbar pr-1 space-y-3">
                {meeting.notes.map((note, idx) => {
                  const catStyle =
                    NOTE_CATEGORIES.find((c) => c.id === note.category) || NOTE_CATEGORIES[1];
                  return (
                    <div key={note.id} className="flex items-start gap-2.5 group">
                      {/* Timestamp & glowing vertical rail */}
                      <div className="flex flex-col items-center w-9 shrink-0 pt-0.5">
                        <span className="text-[10px] font-semibold text-neutral-400 tabular-nums">
                          {note.time}
                        </span>
                        <span
                          className={`mt-1.5 w-3 h-3 rounded-full ${catStyle.dot} ring-4 ring-white/5`}
                        />
                        {idx !== meeting.notes.length - 1 && (
                          <div className="w-[1.5px] h-10 bg-gradient-to-b from-white/20 to-transparent mt-1" />
                        )}
                      </div>

                      {/* Note Bubble */}
                      <div className="flex-1 rounded-2xl bg-[#1A1C20] border border-white/[0.06] p-2.5">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${catStyle.color}`}
                            >
                              {note.category}
                            </span>
                            <span className="text-[10px] text-neutral-400 font-medium">
                              {note.speaker}
                            </span>
                          </div>
                          <button
                            onClick={() => onDeleteNote(meeting.id, note.id)}
                            className="opacity-0 group-hover:opacity-100 text-neutral-500 hover:text-rose-400 transition cursor-pointer"
                            title="Remove note"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-[11.5px] text-neutral-200 leading-relaxed">{note.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Documents Section (matches screenshot Brief.pdf & Requirements.pdf) */}
              <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.06] p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-neutral-300">Documents:</span>
                  <button
                    onClick={() => onOpenDocument(meeting.documents[0])}
                    className="w-6 h-6 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-neutral-300 transition cursor-pointer"
                    title="Inspect / Download Documents"
                  >
                    <Download className="w-3 h-3" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {meeting.documents.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => onOpenDocument(doc)}
                      className="group bg-white rounded-xl p-2 text-left hover:ring-2 hover:ring-[#C5FA64] transition cursor-pointer"
                    >
                      <div className="space-y-1 mb-2 opacity-60">
                        <div className="h-1 w-3/4 bg-neutral-300 rounded" />
                        <div className="h-1 w-full bg-neutral-200 rounded" />
                        <div className="h-1 w-2/3 bg-neutral-200 rounded" />
                      </div>
                      <div className="flex items-center justify-between gap-1 bg-[#121315] text-white rounded-lg px-2 py-1">
                        <span className="text-[9.5px] font-semibold truncate">{doc.name}</span>
                        <FileText className="w-2.5 h-2.5 text-[#C5FA64] shrink-0" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Goal Section (matches screenshot Goal box) */}
              <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.06] p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-semibold text-neutral-300">Goal:</span>
                  <button
                    onClick={() => (editingGoal ? handleSaveGoal() : setEditingGoal(true))}
                    className="w-6 h-6 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-neutral-300 transition cursor-pointer"
                    title={editingGoal ? 'Save goal' : 'Edit goal'}
                  >
                    {editingGoal ? <Check className="w-3 h-3 text-[#C5FA64]" /> : <Pencil className="w-3 h-3" />}
                  </button>
                </div>
                {editingGoal ? (
                  <textarea
                    rows={2}
                    value={goalDraft}
                    onChange={(e) => setGoalDraft(e.target.value)}
                    className="w-full bg-[#121315] text-white text-[11px] rounded-xl p-2 outline-none border border-[#C5FA64]/40 resize-none"
                  />
                ) : (
                  <p className="text-[11.5px] text-neutral-300 leading-relaxed">{meeting.goal}</p>
                )}
              </div>
            </>
          )}

          {/* ONE-TOUCH MEETING SUMMARY REPORT TAB */}
          {activeTab === 'summary' && (
            <div className="space-y-3">
              {!latestReport || latestReport.meetingId !== meeting.id ? (
                <div className="rounded-2xl bg-[#1A1C20] border border-white/10 p-5 text-center">
                  <Sparkles className="w-7 h-7 text-[#C5FA64] mx-auto mb-2" />
                  <div className="text-xs font-bold text-white">Ready to Summarize {meeting.notes.length} Notes</div>
                  <p className="text-[11px] text-neutral-400 mt-1 mb-3">
                    Generate a complete problem diagnosis, decision log, and actionable task list in one touch.
                  </p>
                  <button
                    onClick={onSummarizeReport}
                    className="w-full py-2.5 rounded-full bg-[#C5FA64] hover:bg-[#b5ee50] text-[#121315] text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Summarize Meeting Report Now</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[385px] overflow-y-auto custom-dark-scrollbar pr-1">
                  {/* Report Score & Header */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#232722] to-[#1A1C20] border border-[#C5FA64]/30 p-3">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5FA64]">
                        Executive Summary · {latestReport.generatedAt}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#C5FA64] text-[#121315] text-[10px] font-bold">
                        {latestReport.alignmentScore}% Aligned
                      </span>
                    </div>
                    <p className="text-[11.5px] text-neutral-200 leading-relaxed">
                      {latestReport.executiveSummary}
                    </p>
                  </div>

                  {/* Key Findings / Problems */}
                  <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.06] p-3">
                    <div className="text-[10.5px] font-bold text-orange-300 uppercase tracking-wider mb-1.5">
                      Problem Diagnosed
                    </div>
                    <ul className="space-y-1">
                      {latestReport.keyFindings.map((item, i) => (
                        <li key={i} className="text-[11px] text-neutral-300 flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Resolution Plan */}
                  <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.06] p-3">
                    <div className="text-[10.5px] font-bold text-[#C5FA64] uppercase tracking-wider mb-1.5">
                      Agreed Solution
                    </div>
                    <ul className="space-y-1">
                      {latestReport.resolutionPlan.map((item, i) => (
                        <li key={i} className="text-[11px] text-neutral-300 flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5FA64] mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Items -> One-click push to Dashboard Tasks */}
                  <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.06] p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10.5px] font-bold text-emerald-300 uppercase tracking-wider">
                        Action Items ({latestReport.actionItems.length})
                      </span>
                      <button
                        onClick={() => onPushAllActions(latestReport)}
                        className="text-[10px] font-bold text-[#121315] bg-[#C5FA64] hover:bg-[#b5ee50] px-2 py-0.5 rounded-full transition cursor-pointer flex items-center gap-1"
                      >
                        <ListTodo className="w-3 h-3" />
                        <span>Push All to Tasks</span>
                      </button>
                    </div>
                    <div className="space-y-1.5">
                      {latestReport.actionItems.map((act) => (
                        <div
                          key={act.id}
                          className="flex items-start justify-between gap-2 bg-[#121315] rounded-xl p-2 border border-white/5"
                        >
                          <div className="text-[11px] text-neutral-200 leading-snug">
                            <div>{act.text}</div>
                            <span className="text-[9.5px] text-neutral-500">Owner: {act.owner}</span>
                          </div>
                          <button
                            onClick={() => onPushActionToTask(latestReport, act)}
                            disabled={act.pushed}
                            className={`shrink-0 px-2 py-1 rounded-lg text-[9.5px] font-bold transition cursor-pointer ${
                              act.pushed
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-white/10 hover:bg-[#C5FA64] hover:text-[#121315] text-white'
                            }`}
                          >
                            {act.pushed ? 'Added ✓' : '+ Task'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Report Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={handleCopyMarkdown}
                      className="flex-1 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-[#C5FA64]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Report'}</span>
                    </button>
                    <button
                      onClick={() => onOpenFullReport(latestReport)}
                      className="flex-1 py-2 rounded-full bg-white text-[#121315] hover:bg-neutral-200 text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <span>Full Report</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
