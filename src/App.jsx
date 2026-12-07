import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Calendar,
  LayoutGrid,
  MessageSquareText,
  Plus,
  Users,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { INITIAL_LEADS, INITIAL_MEETINGS, INITIAL_TASKS } from './data/crmData';
import { generateOneTouchReport } from './utils/summarizer';
import AuthScreen from './components/AuthScreen';
import TopScheduleBar from './components/TopScheduleBar';
import LeadsProblemsSection from './components/LeadsProblemsSection';
import TasksSection from './components/TasksSection';
import MeetingNotesPanel from './components/MeetingNotesPanel';
import {
  DocumentPreviewModal,
  FullReportModal,
  NewTaskModal,
  ProblemDetailModal,
  ProfileModal,
} from './components/Modals';
import {
  ProblemsSolverView,
  ReportsArchiveView,
  ScheduleRoadmapView,
} from './components/SecondaryViews';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [activeNav, setActiveNav] = useState('dashboard'); // 'dashboard' | 'problems' | 'reports' | 'schedule'
  const [meetings, setMeetings] = useState(INITIAL_MEETINGS);
  const [activeMeetingId, setActiveMeetingId] = useState(INITIAL_MEETINGS[0].id);
  const [leads] = useState(INITIAL_LEADS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  // In-Meeting & Active Notes state
  const [inMeeting, setInMeeting] = useState(true);
  const [notesActivated, setNotesActivated] = useState(true);
  const [panelTab, setPanelTab] = useState('notes'); // 'notes' | 'summary'
  const [isSummarizing, setIsSummarizing] = useState(false);

  // Generated 1-Touch Reports Archive
  const [reports, setReports] = useState([]);
  const [fullReportModal, setFullReportModal] = useState(null);
  const [inspectedLead, setInspectedLead] = useState(null);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [toast, setToast] = useState(null);

  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      text: 'Innovatek live meeting active — Notes recording ready.',
      time: 'Just now',
    },
    {
      id: 'notif-2',
      text: 'TechNova GPU cost spike (+42%) flagged as Hot Client.',
      time: '12m ago',
    },
  ]);

  const activeMeeting = useMemo(
    () => meetings.find((m) => m.id === activeMeetingId) || meetings[0],
    [meetings, activeMeetingId]
  );

  const latestReportForActive = useMemo(
    () => reports.find((r) => r.meetingId === activeMeeting.id) || null,
    [reports, activeMeeting.id]
  );

  // Dynamic KPIs mirroring the screenshot (34 Deals +3, 20 won +2, 3 lost +1)
  const completedCount = tasks.filter(
    (t) => t.status === 'Completed' || t.status === 'Resolved'
  ).length;
  const kpiDeals = 34 + (tasks.length - INITIAL_TASKS.length);
  const kpiWon = 20 + completedCount;
  const kpiLost = 3;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const pushNotif = (text) => {
    setNotifications((prev) => [
      { id: `notif-${Date.now()}`, text, time: 'Just now' },
      ...prev,
    ]);
  };

  const handleSelectMeeting = (meetingId) => {
    setActiveMeetingId(meetingId);
    setInMeeting(true);
    setNotesActivated(true);
    setPanelTab('notes');
    const m = meetings.find((x) => x.id === meetingId);
    if (m) showToast(`Switched live meeting to ${m.clientName}`);
  };

  const handleAddNote = (meetingId, notePayload) => {
    const newNote = {
      id: `note-${Date.now()}`,
      ...notePayload,
    };
    setMeetings((prev) =>
      prev.map((m) => (m.id === meetingId ? { ...m, notes: [newNote, ...m.notes] } : m))
    );
  };

  const handleDeleteNote = (meetingId, noteId) => {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === meetingId
          ? { ...m, notes: m.notes.filter((n) => n.id !== noteId) }
          : m
      )
    );
  };

  const handleSimulateNote = (meetingId) => {
    const target = meetings.find((m) => m.id === meetingId);
    if (!target) return;

    if (target.liveTranscriptQueue && target.liveTranscriptQueue.length > 0) {
      const [nextItem, ...rest] = target.liveTranscriptQueue;
      const nowTime = new Date().toLocaleTimeString([], { minute: '2-digit', second: '2-digit' });
      const newNote = {
        id: `sim-${Date.now()}`,
        time: nowTime,
        speaker: nextItem.speaker,
        category: nextItem.category,
        text: nextItem.text,
      };
      setMeetings((prev) =>
        prev.map((m) =>
          m.id === meetingId
            ? { ...m, notes: [newNote, ...m.notes], liveTranscriptQueue: rest }
            : m
        )
      );
      showToast(`Captured live ${nextItem.category} note from ${nextItem.speaker}`);
    } else {
      handleAddNote(meetingId, {
        time: 'Now',
        speaker: target.clientName,
        category: 'Decision',
        text: `Confirmed deployment milestone for ${target.problemTitle} and verified target: ${target.targetMetric}.`,
      });
      showToast('Captured live alignment note');
    }
  };

  const handleUpdateGoal = (meetingId, newGoal) => {
    setMeetings((prev) =>
      prev.map((m) => (m.id === meetingId ? { ...m, goal: newGoal } : m))
    );
    showToast('Meeting goal updated');
  };

  const handleOneTouchSummarize = () => {
    setIsSummarizing(true);
    setTimeout(() => {
      const generated = generateOneTouchReport(activeMeeting);
      setReports((prev) => [generated, ...prev.filter((r) => r.meetingId !== activeMeeting.id)]);
      setPanelTab('summary');
      setIsSummarizing(false);
      pushNotif(`1-Touch Summary generated for ${activeMeeting.title}`);
      showToast('Full meeting report summarized in 1 touch!');
    }, 420);
  };

  const buildTaskFromAction = (report, actionItem, idx = 0) => ({
    id: `task-from-rep-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    contactName: report.clientName,
    contactRole: report.clientRole,
    avatar:
      meetings.find((m) => m.id === report.meetingId)?.avatar || meetings[0].avatar,
    type: 'proposal',
    title: actionItem.text.length > 36 ? actionItem.text.slice(0, 36) + '...' : actionItem.text,
    subtitle: `From 1-Touch Report · ${report.problemTitle}`,
    amount: 'Action Item',
    status: 'Waiting Proposal',
    statusOptions: ['Waiting Proposal', 'In Progress', 'Completed'],
    priority: actionItem.priority === 'Hot' ? 'Hot' : 'Normal',
    bucket: 'Due Today',
    featured: false,
    meetingId: report.meetingId,
  });

  const markActionsPushed = (reportId, actionIds) => {
    const idSet = new Set(actionIds);
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              actionItems: r.actionItems.map((a) =>
                idSet.has(a.id) ? { ...a, pushed: true } : a
              ),
            }
          : r
      )
    );
    setFullReportModal((prev) =>
      prev && prev.id === reportId
        ? {
            ...prev,
            actionItems: prev.actionItems.map((a) =>
              idSet.has(a.id) ? { ...a, pushed: true } : a
            ),
          }
        : prev
    );
  };

  const handlePushActionToTask = (report, actionItem) => {
    if (actionItem.pushed) return;
    const newTask = buildTaskFromAction(report, actionItem, 0);
    setTasks((prev) => [newTask, ...prev]);
    markActionsPushed(report.id, [actionItem.id]);
    showToast('Action item pushed to Your Days Tasks');
  };

  const handlePushAllActions = (report) => {
    const unpushed = report.actionItems.filter((a) => !a.pushed);
    if (unpushed.length === 0) {
      showToast('All action items are already in Tasks');
      return;
    }
    const newTasks = unpushed.map((act, idx) => buildTaskFromAction(report, act, idx));
    setTasks((prev) => [...newTasks, ...prev]);
    markActionsPushed(
      report.id,
      unpushed.map((a) => a.id)
    );
    showToast(`Added ${unpushed.length} action item${unpushed.length > 1 ? 's' : ''} to Your Days Tasks`);
  };

  const handleUpdateTaskStatus = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
    if (newStatus === 'Completed' || newStatus === 'Resolved') {
      pushNotif('Task resolved — KPI Deals Won updated!');
      showToast('Problem task marked resolved!');
    }
  };

  const handleStartMeetingForLead = (lead) => {
    const targetId = lead.meetingId || meetings[0].id;
    handleSelectMeeting(targetId);
    setActiveNav('dashboard');
  };

  const handleCreateTaskFromProblem = (lead) => {
    const newTask = {
      id: `task-prob-${Date.now()}`,
      contactName: lead.name,
      contactRole: lead.role,
      avatar: lead.avatar,
      type: 'proposal',
      title: `Solve: ${lead.problemTag}`,
      subtitle: lead.estimatedImpact,
      amount: lead.estimatedImpact,
      status: 'Waiting Proposal',
      statusOptions: ['Waiting Proposal', 'In Progress', 'Completed'],
      priority: lead.heat >= 4 ? 'Hot' : 'Normal',
      bucket: 'Due Today',
      featured: false,
      meetingId: lead.meetingId,
    };
    setTasks((prev) => [newTask, ...prev]);
    setActiveNav('dashboard');
    showToast(`Created fix task for ${lead.name}`);
  };

  const handleAuthenticated = (user) => {
    try {
      const existingRaw = localStorage.getItem('orbitmeet_registered_users');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const filtered = existing.filter(
        (u) => u.email.toLowerCase() !== user.email.toLowerCase()
      );
      localStorage.setItem(
        'orbitmeet_registered_users',
        JSON.stringify([user, ...filtered])
      );
    } catch {
      // Ignore storage write issues
    }
    setCurrentUser(user);
    showToast(`Welcome, ${user.name}`);
  };

  const handleLogout = () => {
    setProfileModalOpen(false);
    setCurrentUser(null);
  };

  const handleSaveProfile = (updatedUser) => {
    setCurrentUser(updatedUser);
    try {
      const existingRaw = localStorage.getItem('orbitmeet_registered_users');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const filtered = existing.filter(
        (u) => u.email.toLowerCase() !== updatedUser.email.toLowerCase()
      );
      localStorage.setItem(
        'orbitmeet_registered_users',
        JSON.stringify([updatedUser, ...filtered])
      );
    } catch {
      // Ignore storage write issues
    }
    showToast('Profile updated');
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutGrid, label: 'CRM Dashboard' },
    { id: 'problems', icon: Users, label: 'Current Problems & Leads' },
    { id: 'reports', icon: MessageSquareText, label: '1-Touch Reports Archive' },
    { id: 'schedule', icon: Calendar, label: 'Meeting Schedule' },
  ];

  if (!currentUser) {
    return <AuthScreen onAuthenticated={handleAuthenticated} />;
  }

  const totalNotesCount = meetings.reduce((acc, m) => acc + m.notes.length, 0);

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#121315] pb-8">
      {/* Live Toast Feedback */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#121315] text-white px-4 py-2.5 rounded-full shadow-2xl border border-white/10 flex items-center gap-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#C5FA64]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Navigation & Schedule Timeline */}
      <TopScheduleBar
        currentUser={currentUser}
        meetings={meetings}
        activeMeetingId={activeMeetingId}
        onSelectMeeting={handleSelectMeeting}
        onOpenScheduleView={() => setActiveNav('schedule')}
        notifications={notifications}
        onClearNotifications={() => setNotifications([])}
        onOpenProfileModal={() => setProfileModalOpen(true)}
        onLogout={handleLogout}
        stats={{
          notesCount: totalNotesCount,
          reportsCount: reports.length,
          wonCount: kpiWon,
        }}
      />

      {/* Workspace Header Row: Back + HELIXCRM + New Task + KPIs */}
      <div className="px-5 pt-3 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setActiveNav('dashboard')}
            title="Return to main dashboard"
            className="w-10 h-10 rounded-full bg-white border border-black/5 shadow-2xs flex items-center justify-center hover:bg-neutral-100 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#121315]" />
          </button>

          <h1 className="text-[28px] sm:text-[32px] font-extrabold tracking-tight leading-none select-none">
            HELI<span className="text-[#8CE02C]">X</span>
            <span className="font-light tracking-normal">CRM</span>
          </h1>

          <button
            onClick={() => setNewTaskOpen(true)}
            className="bg-[#121315] hover:bg-neutral-800 text-white text-xs font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Task</span>
          </button>
        </div>

        {/* KPI Metrics matching screenshot */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-9 pr-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight tabular-nums">{kpiDeals}</span>
            <span className="text-xs text-neutral-500 font-medium">Deals</span>
            <span className="ml-0.5 -translate-y-2.5 px-1.5 py-0.5 rounded-full bg-[#C5FA64] text-[#121315] text-[10px] font-bold">
              +3
            </span>
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight tabular-nums">{kpiWon}</span>
            <span className="text-xs text-neutral-500 font-medium">won</span>
            <span className="ml-0.5 -translate-y-2.5 px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-600 text-[10px] font-bold">
              +2
            </span>
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight tabular-nums">{kpiLost}</span>
            <span className="text-xs text-neutral-500 font-medium">lost</span>
            <span className="ml-0.5 -translate-y-2.5 px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-600 text-[10px] font-bold">
              ↓1
            </span>
          </div>

          {reports.length > 0 && (
            <button
              onClick={() => setActiveNav('reports')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/5 shadow-2xs text-xs font-semibold hover:bg-[#C5FA64] transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-lime-600" />
              <span>{reports.length} Report{reports.length > 1 ? 's' : ''} Saved</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Workspace Grid: Left Icon Rail + Center Content + Right Floating Meeting & Notes Drawer */}
      <div className="px-5 flex flex-col lg:flex-row items-start gap-5">
        {/* Left Vertical Icon Rail */}
        <nav className="flex lg:flex-col items-center gap-2.5 bg-transparent lg:pt-8 shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                title={item.label}
                className={`relative w-11 h-11 rounded-full flex items-center justify-center transition cursor-pointer ${
                  active
                    ? 'bg-[#121315] text-white shadow-md'
                    : 'bg-white text-neutral-500 hover:text-[#121315] border border-black/5 shadow-2xs'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.id === 'reports' && reports.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C5FA64] text-[#121315] text-[9px] font-bold flex items-center justify-center border border-[#F4F5F7]">
                    {reports.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Center Main Content */}
        <main className="flex-1 min-w-0 space-y-6 w-full">
          {activeNav === 'dashboard' && (
            <>
              <LeadsProblemsSection
                leads={leads}
                onInspectLead={setInspectedLead}
                onStartMeetingForLead={handleStartMeetingForLead}
              />
              <TasksSection
                tasks={tasks}
                onUpdateTaskStatus={handleUpdateTaskStatus}
                onJoinMeetingFromTask={(task) =>
                  handleSelectMeeting(task.meetingId || activeMeetingId)
                }
                onOpenTaskReport={(task) => {
                  const rep = reports.find((r) => r.meetingId === task.meetingId);
                  if (rep) setFullReportModal(rep);
                  else {
                    handleSelectMeeting(task.meetingId || activeMeetingId);
                    setPanelTab('notes');
                  }
                }}
              />
            </>
          )}

          {activeNav === 'problems' && (
            <ProblemsSolverView
              leads={leads}
              onInspectLead={setInspectedLead}
              onStartMeetingForLead={handleStartMeetingForLead}
            />
          )}

          {activeNav === 'reports' && (
            <ReportsArchiveView
              reports={reports}
              onOpenFullReport={setFullReportModal}
              onSelectMeeting={(id) => {
                handleSelectMeeting(id);
                setActiveNav('dashboard');
              }}
            />
          )}

          {activeNav === 'schedule' && (
            <ScheduleRoadmapView
              meetings={meetings}
              activeMeetingId={activeMeetingId}
              onSelectMeeting={(id) => {
                handleSelectMeeting(id);
                setActiveNav('dashboard');
              }}
            />
          )}
        </main>

        {/* Right Floating Meeting & Active Notes / 1-Touch Summary Panel */}
        <MeetingNotesPanel
          meeting={activeMeeting}
          inMeeting={inMeeting}
          onToggleInMeeting={() => setInMeeting((v) => !v)}
          notesActivated={notesActivated}
          onToggleNotesActivated={() => {
            setNotesActivated((v) => !v);
            if (!notesActivated) setPanelTab('notes');
          }}
          activeTab={panelTab}
          onChangeTab={setPanelTab}
          onAddNote={handleAddNote}
          onDeleteNote={handleDeleteNote}
          onSimulateNote={handleSimulateNote}
          onUpdateGoal={handleUpdateGoal}
          onSummarizeReport={handleOneTouchSummarize}
          isSummarizing={isSummarizing}
          latestReport={latestReportForActive}
          onPushActionToTask={handlePushActionToTask}
          onPushAllActions={handlePushAllActions}
          onOpenFullReport={setFullReportModal}
          onOpenDocument={setPreviewDoc}
          onExpandVideoModal={() => {
            const matchedLead =
              leads.find((l) => l.meetingId === activeMeeting.id) || leads[0];
            setInspectedLead(matchedLead);
          }}
        />
      </div>

      {/* Modals */}
      <FullReportModal
        report={fullReportModal}
        onClose={() => setFullReportModal(null)}
        onPushAllActions={handlePushAllActions}
      />

      <ProblemDetailModal
        lead={inspectedLead}
        onClose={() => setInspectedLead(null)}
        onLaunchMeeting={handleStartMeetingForLead}
        onCreateTaskFromProblem={handleCreateTaskFromProblem}
      />

      <NewTaskModal
        open={newTaskOpen}
        onClose={() => setNewTaskOpen(false)}
        onAddTask={(t) => {
          setTasks((prev) => [t, ...prev]);
          showToast(`Added task: ${t.title}`);
        }}
        meetings={meetings}
      />

      <DocumentPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />

      <ProfileModal
        open={profileModalOpen}
        user={currentUser}
        onClose={() => setProfileModalOpen(false)}
        onSaveProfile={handleSaveProfile}
        onLogout={handleLogout}
      />
    </div>
  );
}
