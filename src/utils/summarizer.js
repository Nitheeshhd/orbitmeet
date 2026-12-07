/**
 * Synthesizes a structured One-Touch Meeting Report from live meeting notes,
 * active problem telemetry, and the defined quantitative goal.
 */
export function generateOneTouchReport(meeting) {
  const notes = meeting.notes || [];
  const problems = notes.filter((n) => n.category === 'Problem' || n.category === 'Risk');
  const decisions = notes.filter((n) => n.category === 'Decision');
  const metrics = notes.filter((n) => n.category === 'Metric');
  const actions = notes.filter((n) => n.category === 'Action');

  // Also detect unstructured action-like notes if user typed General notes
  const generalNotes = notes.filter(
    (n) => !['Problem', 'Risk', 'Decision', 'Metric', 'Action'].includes(n.category)
  );

  const inferredActions = generalNotes.filter((n) =>
    /\b(send|create|fix|deploy|review|schedule|share|update|build|check|follow)\b/i.test(n.text)
  );

  const allActions = [...actions, ...inferredActions].map((item, idx) => ({
    id: `rep-act-${meeting.id}-${idx}-${item.id}`,
    text: item.text,
    owner: item.speaker || 'Alex Rivera',
    priority: idx === 0 ? 'Hot' : 'Due Today',
    pushed: false,
  }));

  if (allActions.length === 0) {
    allActions.push({
      id: `rep-act-${meeting.id}-default`,
      text: `Follow up with ${meeting.clientName} on ${meeting.problemTitle} implementation plan`,
      owner: 'Alex Rivera',
      priority: 'Hot',
      pushed: false,
    });
  }

  const keyFindings = [
    ...problems.map((p) => p.text),
    ...generalNotes.filter((g) => !inferredActions.includes(g)).map((g) => g.text),
  ];

  const resolutionPlan =
    decisions.length > 0
      ? decisions.map((d) => d.text)
      : [`Execute targeted remediation for ${meeting.problemTitle} aligned with ${meeting.targetMetric}.`];

  const metricTargets =
    metrics.length > 0
      ? metrics.map((m) => m.text)
      : [`Baseline: ${meeting.baselineMetric} -> Target: ${meeting.targetMetric}`];

  const alignmentScore = Math.min(98, 72 + notes.length * 4 + (decisions.length > 0 ? 6 : 0));

  const executiveSummary = `Meeting with ${meeting.clientName} (${meeting.clientRole}) focused on resolving "${meeting.problemTitle}". Captured ${notes.length} live note${notes.length === 1 ? '' : 's'} covering ${problems.length || 1} core blocker(s), ${decisions.length || 1} agreed solution decision(s), and ${allActions.length} concrete action item(s) toward the goal: ${meeting.goal}`;

  const generatedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const markdown = [
    `# Meeting Summary Report: ${meeting.title}`,
    `**Client:** ${meeting.clientName} (${meeting.clientRole})`,
    `**Generated:** ${generatedAt} · **Alignment Score:** ${alignmentScore}%`,
    ``,
    `## Executive Summary`,
    executiveSummary,
    ``,
    `## Current Problem Diagnosed`,
    `- **Issue:** ${meeting.problemTitle}`,
    `- **Business Impact:** ${meeting.problemImpact}`,
    ...keyFindings.map((f) => `- ${f}`),
    ``,
    `## Goal & Quantitative Targets`,
    `- ${meeting.goal}`,
    ...metricTargets.map((m) => `- ${m}`),
    ``,
    `## Decisions & Solution Plan`,
    ...resolutionPlan.map((d) => `- ${d}`),
    ``,
    `## Action Items`,
    ...allActions.map((a, i) => `${i + 1}. [ ] ${a.text} _(Owner: ${a.owner})_`),
  ].join('\n');

  return {
    id: `report-${meeting.id}-${Date.now()}`,
    meetingId: meeting.id,
    title: meeting.title,
    clientName: meeting.clientName,
    clientRole: meeting.clientRole,
    problemTitle: meeting.problemTitle,
    generatedAt,
    noteCount: notes.length,
    alignmentScore,
    executiveSummary,
    keyFindings: keyFindings.length > 0 ? keyFindings : [meeting.problemImpact],
    resolutionPlan,
    metricTargets,
    actionItems: allActions,
    markdown,
  };
}
