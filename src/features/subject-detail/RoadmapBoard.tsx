import { Fragment, useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { storageService } from '../../services/storage';
import { CLOUD_SYNC_EVENT } from '../../services/firebase/syncService';
import type {
  MilestoneProgress,
  MilestoneStatus,
  Subject,
} from '../../types/study';

interface RoadmapBoardProps {
  subject: Subject;
}

const STATUS_CYCLE: Record<MilestoneStatus, MilestoneStatus> = {
  not_started: 'in_progress',
  in_progress: 'mastered',
  mastered: 'not_started',
};

const STATUS_META: Record<
  MilestoneStatus,
  { label: string; className: string }
> = {
  not_started: {
    label: 'Chưa học',
    className:
      'border border-sage-border bg-mist text-ink-soft hover:bg-sage-tint',
  },
  in_progress: {
    label: 'Đang học',
    className:
      'border border-firefly/40 bg-firefly-soft text-wood hover:bg-firefly/20',
  },
  mastered: {
    label: 'Đã nắm',
    className:
      'border border-moss/30 bg-moss-soft text-moss hover:bg-moss/20',
  },
};

export function RoadmapBoard({ subject }: RoadmapBoardProps) {
  const roadmap = subject.roadmap;
  const [progressMap, setProgressMap] = useState<
    Record<string, MilestoneProgress>
  >(() => storageService.getRoadmapProgress(subject.id));
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');
  const [draftLink, setDraftLink] = useState('');
  const [savedBannerId, setSavedBannerId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setProgressMap(storageService.getRoadmapProgress(subject.id));
    setExpandedId(null);
  }, [subject.id]);

  useEffect(() => {
    const handleSync = () => {
      setProgressMap(storageService.getRoadmapProgress(subject.id));
    };
    window.addEventListener(CLOUD_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(CLOUD_SYNC_EVENT, handleSync);
  }, [subject.id]);

  if (!roadmap) return null;

  const milestones = roadmap.milestones;
  const masteredCount = milestones.filter(
    (m) => progressMap[m.id]?.status === 'mastered'
  ).length;
  const progressPercent =
    milestones.length > 0
      ? Math.round((masteredCount / milestones.length) * 100)
      : 0;

  const nextMilestone =
    milestones.find((m) => progressMap[m.id]?.status === 'in_progress') ??
    milestones.find((m) => progressMap[m.id]?.status !== 'mastered') ??
    null;

  const handleCycleStatus = (milestoneId: string) => {
    const currentStatus: MilestoneStatus =
      progressMap[milestoneId]?.status ?? 'not_started';
    const nextStatus = STATUS_CYCLE[currentStatus];
    const updated = storageService.setMilestoneStatus(
      subject.id,
      milestoneId,
      nextStatus
    );
    setProgressMap(updated);
  };

  const handleToggleExpand = (milestoneId: string) => {
    if (expandedId === milestoneId) {
      setExpandedId(null);
      return;
    }
    const existing = progressMap[milestoneId];
    setDraftNote(existing?.note ?? '');
    setDraftLink(existing?.practiceLink ?? '');
    setSavedBannerId(null);
    setExpandedId(milestoneId);
  };

  const handleSaveDetails = (milestoneId: string) => {
    const updated = storageService.saveMilestoneDetails(subject.id, milestoneId, {
      note: draftNote,
      practiceLink: draftLink,
    });
    setProgressMap(updated);
    setSavedBannerId(milestoneId);
  };

  const handleCopyCode = async (milestoneId: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(milestoneId);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-4">
      {/* Compact Summary Strip */}
      <div className="rounded-lg border border-sage-border bg-paper p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-ink-soft">
            <span className="font-semibold text-ink">Đánh giá FLM:</span>{' '}
            {roadmap.assessmentSummary}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {roadmap.resources.map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-sage-border bg-mist/60 px-2.5 py-1 text-xs font-medium text-moss hover:bg-moss-soft transition-colors"
              >
                <span>{res.label}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-sage-border/60">
          <div className="flex items-center gap-3 min-w-[220px] flex-1">
            <div className="h-2 flex-1 max-w-xs overflow-hidden rounded-full bg-mist-deep">
              <div
                className="h-full rounded-full bg-moss transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-mono font-semibold text-ink">
              {masteredCount}/{milestones.length} mốc đã nắm
            </span>
          </div>

          <div className="text-xs text-ink-soft">
            <span className="font-semibold text-ink">Tiếp theo:</span>{' '}
            {nextMilestone ? (
              <span className="text-moss font-medium">
                M{nextMilestone.order} — {nextMilestone.title}
              </span>
            ) : (
              <span className="text-moss font-semibold">
                Hoàn thành toàn bộ lộ trình
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Milestone Table */}
      <div className="overflow-x-auto rounded-lg border border-sage-border bg-paper">
        <table className="min-w-full divide-y divide-sage-border/70 text-left text-xs sm:text-sm">
          <thead className="bg-mist/70 text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="w-16 px-3 py-2.5">Mốc</th>
              <th className="px-3 py-2.5">Chủ đề & Nội dung</th>
              <th className="w-32 px-3 py-2.5 text-center">Trạng thái</th>
              <th className="w-32 px-3 py-2.5 text-right">Ghi chú / Lab</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sage-border/50 bg-paper">
            {milestones.map((m) => {
              const record = progressMap[m.id];
              const status: MilestoneStatus = record?.status ?? 'not_started';
              const statusMeta = STATUS_META[status];
              const isExpanded = expandedId === m.id;
              const hasSavedDetails = Boolean(
                record?.note?.trim() || record?.practiceLink?.trim()
              );

              return (
                <Fragment key={m.id}>
                  <tr className="hover:bg-sage-tint/25 transition-colors align-top">
                    <td className="px-3 py-3 whitespace-nowrap font-mono text-xs font-semibold text-ink-soft">
                      M{m.order}
                    </td>

                    <td className="px-3 py-3 space-y-1.5">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-semibold text-ink">
                          {m.title}
                        </span>
                        {m.weekLabel && (
                          <span className="rounded bg-moss-soft/70 px-1.5 py-0.5 text-[11px] font-mono font-semibold text-moss">
                            {m.weekLabel}
                          </span>
                        )}
                        <span className="text-[11px] font-mono text-ink-soft">
                          {m.sessionsLabel}
                        </span>
                      </div>
                      <ul className="list-disc pl-4 space-y-0.5 text-xs text-ink-soft">
                        {m.topics.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </td>

                    <td className="px-3 py-3 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleCycleStatus(m.id)}
                        title="Bấm để đổi trạng thái"
                        className={`inline-flex items-center justify-center rounded px-2.5 py-1 text-xs font-semibold transition-colors ${statusMeta.className}`}
                      >
                        {statusMeta.label}
                      </button>
                    </td>

                    <td className="px-3 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleExpand(m.id)}
                        className="inline-flex items-center gap-1 rounded border border-sage-border bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft hover:bg-sage-tint hover:text-ink transition-colors"
                      >
                        <FileText className="h-3 w-3" />
                        <span>Ghi chú / Lab</span>
                        {hasSavedDetails && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-moss"
                            aria-label="Đã có ghi chú"
                          />
                        )}
                        {isExpanded ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </button>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr className="bg-mist/40">
                      <td colSpan={4} className="px-4 py-3">
                        <div className="space-y-3 max-w-3xl">
                          <div className="text-xs text-ink">
                            <span className="font-semibold text-moss">
                              Bài tập thực hành:
                            </span>{' '}
                            {m.practiceTask}
                          </div>

                          {m.codingSteps && m.codingSteps.length > 0 && (
                            <div className="space-y-1">
                              <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                                Các bước code
                              </div>
                              <ol className="list-decimal pl-4 space-y-0.5 text-xs text-ink">
                                {m.codingSteps.map((step) => (
                                  <li key={step}>{step}</li>
                                ))}
                              </ol>
                            </div>
                          )}

                          {m.codeExample && (
                            <div className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                                  Code mẫu tham khảo
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopyCode(m.id, m.codeExample!)
                                  }
                                  className="inline-flex items-center gap-1 rounded border border-sage-border bg-paper px-2 py-0.5 text-[11px] font-medium text-ink-soft hover:text-ink"
                                >
                                  <Copy className="h-3 w-3" />
                                  {copiedId === m.id ? 'Đã copy' : 'Copy'}
                                </button>
                              </div>
                              <pre className="overflow-x-auto rounded bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-100 font-mono">
                                <code>{m.codeExample}</code>
                              </pre>
                            </div>
                          )}

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor={`practice-link-${m.id}`}
                                className="block text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-1"
                              >
                                Link bài tập / Repo
                              </label>
                              <input
                                id={`practice-link-${m.id}`}
                                type="url"
                                value={draftLink}
                                onChange={(e) => setDraftLink(e.target.value)}
                                placeholder="https://github.com/..."
                                className="w-full rounded border border-sage-border bg-paper px-2.5 py-1.5 text-xs text-ink outline-none focus:border-moss"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor={`milestone-note-${m.id}`}
                                className="block text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-1"
                              >
                                Ghi chú cá nhân
                              </label>
                              <textarea
                                id={`milestone-note-${m.id}`}
                                rows={2}
                                value={draftNote}
                                onChange={(e) => setDraftNote(e.target.value)}
                                placeholder="Ghi lại lệnh hay dùng, lỗi gặp phải..."
                                className="w-full rounded border border-sage-border bg-paper px-2.5 py-1.5 text-xs text-ink outline-none focus:border-moss"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleSaveDetails(m.id)}
                              className="inline-flex items-center gap-1 rounded bg-moss px-3 py-1.5 text-xs font-semibold text-white hover:bg-moss-hover transition-colors"
                            >
                              <Check className="h-3.5 w-3.5" />
                              Lưu ghi chú
                            </button>
                            {savedBannerId === m.id && (
                              <span className="text-xs font-medium text-moss">
                                Đã lưu!
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
