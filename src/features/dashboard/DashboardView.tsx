import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, BookMarked, Play, Plus, Search, X } from 'lucide-react';
import { storageService } from '../../services/storage';
import { CLOUD_SYNC_EVENT } from '../../services/firebase/syncService';
import { createDynamicExamPack } from '../../services/exam/examEngine';
import type { Subject } from '../../types/study';
import type { ExamLaunchState } from '../exam/types';
import { ExamScheduleWidget } from '../../components/ExamScheduleWidget';
import {
  COURSE_GROUPS,
  getSubjectCourseGroup,
  type CourseGroup,
} from '../../utils/courseGrouping';
import {
  TERMS,
  getDefaultTermId,
  getSubjectsForTerm,
} from '../../data/terms';

const ACTIVE_TERM_STORAGE_KEY = 'study_quiz_hub_active_term';

function readInitialTermId(): string {
  try {
    const saved = window.localStorage.getItem(ACTIVE_TERM_STORAGE_KEY);
    if (saved && TERMS.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultTermId();
}

type SubjectFilter = 'all' | 'review';

const CODE_BADGE_TONES = [
  'bg-moss-soft text-moss border border-moss/20',
  'bg-rain-soft text-rain-ink border border-rain/25',
  'bg-wood-soft text-wood border border-wood/20',
  'bg-blossom-soft text-blossom-ink border border-blossom/25',
];

export function DashboardView() {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState<Subject[]>(() =>
    storageService.getSubjects()
  );
  const [selectedTermId, setSelectedTermId] = useState<string>(readInitialTermId);
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<SubjectFilter>('all');
  const [selectedCourseGroup, setSelectedCourseGroup] = useState<CourseGroup>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const handleSync = () => {
      setSubjects(storageService.getSubjects());
    };
    window.addEventListener(CLOUD_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(CLOUD_SYNC_EVENT, handleSync);
  }, []);

  const handleSelectTerm = (termId: string) => {
    setSelectedTermId(termId);
    setSelectedCourseGroup('all');
    setFilterMode('all');
    setQuery('');
    try {
      window.localStorage.setItem(ACTIVE_TERM_STORAGE_KEY, termId);
    } catch {
      // ignore storage errors
    }
  };

  const termSubjects = getSubjectsForTerm(subjects, selectedTermId);

  const subjectSummaries = termSubjects.map((subject) => {
    const progress = storageService.getProgress(subject.id);
    const wrongIds = Object.entries(progress.wrongQuestionStats)
      .filter(([, w]) => !w.mastered)
      .map(([id]) => id);
    const wrongCount = wrongIds.length;
    const quizCount = subject.examPacks.filter(
      (p) => p.category === 'quiz'
    ).length;
    const finalCount = subject.examPacks.filter(
      (p) => p.category === 'final'
    ).length;

    const isRoadmap = subject.mode === 'roadmap' && Boolean(subject.roadmap);
    const roadmapMilestones = subject.roadmap?.milestones ?? [];
    const roadmapProgress = isRoadmap
      ? storageService.getRoadmapProgress(subject.id)
      : {};
    const roadmapTotal = roadmapMilestones.length;
    const roadmapMastered = roadmapMilestones.filter(
      (m) => roadmapProgress[m.id]?.status === 'mastered'
    ).length;
    const inProgressMilestone = roadmapMilestones.find(
      (m) => roadmapProgress[m.id]?.status === 'in_progress'
    );
    const nextUnfinishedMilestone = roadmapMilestones.find(
      (m) => roadmapProgress[m.id]?.status !== 'mastered'
    );
    const nextMilestoneTitle = isRoadmap
      ? (inProgressMilestone?.title ??
        nextUnfinishedMilestone?.title ??
        'Hoàn thành')
      : null;

    const completedChapters = progress.completedChapterIds.length;
    const totalChapters = subject.chapters.length;
    const progressPercent = isRoadmap
      ? roadmapTotal > 0
        ? Math.round((roadmapMastered / roadmapTotal) * 100)
        : 0
      : totalChapters > 0
        ? Math.round((completedChapters / totalChapters) * 100)
        : 0;
    const nextChapter =
      subject.chapters.find(
        (ch) => !progress.completedChapterIds.includes(ch.id)
      ) ?? subject.chapters[0];

    return {
      subject,
      isRoadmap,
      roadmapTotal,
      roadmapMastered,
      nextMilestoneTitle,
      wrongIds,
      wrongCount,
      quizCount,
      finalCount,
      completedChapters,
      totalChapters,
      progressPercent,
      nextChapter,
    };
  });

  const isRoadmapTerm =
    subjectSummaries.length > 0 &&
    subjectSummaries.every((item) => item.isRoadmap);
  const showCourseGroupStrip = selectedTermId === 'term-5';

  const subjectsNeedingReview = subjectSummaries.filter(
    (item) => item.wrongCount > 0
  ).length;

  const primaryReviewTarget = subjectSummaries.find((s) => s.wrongCount > 0);
  const fallbackStudyTarget = subjectSummaries[0];

  const handleQuickReview = () => {
    if (!primaryReviewTarget) return;
    const { subject, wrongIds } = primaryReviewTarget;
    const pack = createDynamicExamPack({
      subjectId: subject.id,
      category: 'mistake',
      title: `Ôn nhanh ${wrongIds.length} câu cần nhớ (${subject.code})`,
      chapterIds: subject.chapters.map((c) => c.id),
      questionCount: wrongIds.length,
      durationMinutes: Math.max(5, Math.ceil(wrongIds.length * 1.5)),
      fixedQuestionIds: wrongIds,
    });
    const launchState: ExamLaunchState = {
      pack,
      mode: 'practice',
      shuffleQuestions: true,
      shuffleOptions: true,
    };
    navigate(`/subjects/${subject.id}/exam`, { state: launchState });
  };

  const filtered = subjectSummaries.filter(({ subject, wrongCount }) => {
    if (selectedCourseGroup !== 'all') {
      const grp = getSubjectCourseGroup(subject.id, subject.code);
      if (grp !== selectedCourseGroup) return false;
    }
    if (filterMode === 'review' && wrongCount === 0) {
      return false;
    }
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      subject.code.toLowerCase().includes(q) ||
      subject.name.toLowerCase().includes(q)
    );
  });

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    storageService.createSubject({
      code,
      name,
      description,
      termId: selectedTermId,
    });
    setSubjects(storageService.getSubjects());
    setCode('');
    setName('');
    setDescription('');
    setShowCreateModal(false);
  };

  const isFallbackExamBank = Boolean(
    fallbackStudyTarget?.subject.id.includes('-past')
  );

  const quickStudyUrl =
    fallbackStudyTarget?.nextChapter && !isFallbackExamBank
      ? `/subjects/${fallbackStudyTarget.subject.id}/study/${fallbackStudyTarget.nextChapter.id}`
      : fallbackStudyTarget
        ? `/subjects/${fallbackStudyTarget.subject.id}`
        : '/';

  return (
    <div className="space-y-4">
      {/* Compact Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {primaryReviewTarget ? (
            <button
              type="button"
              onClick={handleQuickReview}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-moss px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-moss-hover transition-colors"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Bắt đầu ôn ngay
            </button>
          ) : (
            <Link
              to={quickStudyUrl}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-moss px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-moss-hover transition-colors"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Bắt đầu ôn ngay
            </Link>
          )}

          <Link
            to="/mistakes"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-sage-border bg-paper px-3 py-2 text-xs sm:text-sm font-semibold text-ink-soft hover:bg-sage-tint hover:text-ink transition-colors"
            title="Mở sổ tay câu sai & Flashcard"
          >
            <BookMarked className="h-3.5 w-3.5 text-blossom-ink" />
            <span>Sổ tay câu sai</span>
          </Link>

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            aria-label="Thêm môn học"
            title="Thêm môn học"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-sage-border bg-paper px-3 py-2 text-xs sm:text-sm font-medium text-ink-soft hover:bg-sage-tint hover:text-ink transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Thêm môn</span>
          </button>
        </div>

        <ExamScheduleWidget />
      </div>

      {/* Multi-Term Switcher + Subject Filters */}
      <div className="space-y-2.5 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Chọn kỳ học"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-paper border border-sage-border"
          >
            {TERMS.map((term) => {
              const isSelected = selectedTermId === term.id;
              const termCount = getSubjectsForTerm(subjects, term.id).length;
              return (
                <button
                  key={term.id}
                  type="button"
                  onClick={() => handleSelectTerm(term.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-moss text-white'
                      : 'text-ink-soft hover:text-ink hover:bg-mist/70'
                  }`}
                >
                  <span>{term.label}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isSelected ? 'text-white/85' : 'text-ink-soft/80'
                    }`}
                  >
                    ({termCount})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {subjectsNeedingReview > 0 && (
              <button
                type="button"
                onClick={() =>
                  setFilterMode((prev) => (prev === 'review' ? 'all' : 'review'))
                }
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5 ${
                  filterMode === 'review'
                    ? 'bg-firefly text-ink'
                    : 'border border-sage-border bg-paper text-ink-soft hover:bg-sage-tint'
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5 text-wood shrink-0" />
                <span>Cần ôn lại ({subjectsNeedingReview})</span>
              </button>
            )}

            <div className="relative w-44 sm:w-48">
              <Search className="h-3.5 w-3.5 text-ink-soft/70 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm nhanh môn..."
                className="w-full rounded-lg border border-sage-border bg-paper pl-8 pr-3 py-1.5 text-xs text-ink placeholder:text-ink-soft/60 outline-none focus:border-moss transition-colors"
              />
            </div>
          </div>
        </div>

        {showCourseGroupStrip && (
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-paper border border-sage-border w-fit">
            {COURSE_GROUPS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? subjectSummaries.length
                  : subjectSummaries.filter(
                      (s) =>
                        getSubjectCourseGroup(s.subject.id, s.subject.code) ===
                        tab.id
                    ).length;
              const isActive = selectedCourseGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCourseGroup(tab.id)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-moss text-white'
                      : 'text-ink-soft hover:text-ink hover:bg-mist/70'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isActive ? 'text-white/85' : 'text-ink-soft/80'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Minimal Subject Table */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-sage-border bg-paper p-8 text-center">
          <p className="text-sm font-medium text-ink">
            Không tìm thấy môn học phù hợp.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-sage-border bg-paper">
          <table className="min-w-full divide-y divide-sage-border/70 text-left text-xs sm:text-sm">
            <thead className="bg-mist/70 text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
              <tr>
                <th className="w-28 px-3 py-2.5">Mã môn</th>
                <th className="px-3 py-2.5">Tên môn học</th>
                <th className="hidden sm:table-cell w-44 px-3 py-2.5">Tiến độ</th>
                <th className="hidden md:table-cell px-3 py-2.5">
                  {isRoadmapTerm ? 'Tiếp theo' : 'Cần ôn'}
                </th>
                <th className="w-28 px-3 py-2.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-border/50 bg-paper">
              {filtered.map(
                (
                  {
                    subject,
                    isRoadmap,
                    roadmapTotal,
                    roadmapMastered,
                    nextMilestoneTitle,
                    wrongCount,
                    quizCount,
                    finalCount,
                    completedChapters,
                    totalChapters,
                    progressPercent,
                  },
                  idx
                ) => {
                  const badgeTone =
                    CODE_BADGE_TONES[idx % CODE_BADGE_TONES.length];
                  const hoverSummary = isRoadmap
                    ? `${roadmapMastered}/${roadmapTotal} milestone đã nắm`
                    : `${subject.questions.length} câu hỏi · ${quizCount} bài Quiz · ${finalCount} đề Thi thử`;

                  return (
                    <tr
                      key={subject.id}
                      title={hoverSummary}
                      className="group hover:bg-sage-tint/35 transition-colors"
                    >
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-mono font-semibold ${badgeTone}`}
                        >
                          {subject.code}
                        </span>
                      </td>

                      <td className="px-3 py-2.5">
                        <Link
                          to={`/subjects/${subject.id}`}
                          className="font-semibold text-ink group-hover:text-moss transition-colors"
                        >
                          {subject.name}
                        </Link>
                      </td>

                      <td className="hidden sm:table-cell px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist-deep">
                            <div
                              className="h-full rounded-full bg-moss transition-all"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono text-ink-soft shrink-0">
                            {isRoadmap
                              ? `${roadmapMastered}/${roadmapTotal} mốc`
                              : `${completedChapters}/${totalChapters}`}
                          </span>
                        </div>
                      </td>

                      <td className="hidden md:table-cell px-3 py-2.5">
                        {isRoadmap ? (
                          <span
                            className={`text-xs ${
                              nextMilestoneTitle === 'Hoàn thành'
                                ? 'font-semibold text-moss'
                                : 'text-ink-soft'
                            }`}
                          >
                            {nextMilestoneTitle}
                          </span>
                        ) : wrongCount > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded bg-firefly-soft border border-firefly/30 px-2 py-0.5 text-[11px] font-medium text-wood">
                            <AlertCircle className="h-3 w-3 text-firefly" />
                            {wrongCount} câu
                          </span>
                        ) : (
                          <span className="text-xs text-ink-soft">—</span>
                        )}
                      </td>

                      <td className="px-3 py-2.5 text-right whitespace-nowrap">
                        <Link
                          to={`/subjects/${subject.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-moss hover:underline"
                        >
                          Học tiếp
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                }
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Subject Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-3xl border border-sage-border bg-paper p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">
                Thêm Môn Học Mới
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl p-1.5 text-ink-soft hover:bg-sage-tint hover:text-ink transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="subject-code"
                  className="block text-sm font-medium text-ink"
                >
                  Mã môn
                </label>
                <input
                  id="subject-code"
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="VD: SWP391, PRN212..."
                  className="mt-1.5 w-full rounded-xl border border-sage-border bg-mist/60 px-3.5 py-2 text-sm text-ink outline-none focus:border-moss focus:bg-paper"
                />
              </div>

              <div>
                <label
                  htmlFor="subject-name"
                  className="block text-sm font-medium text-ink"
                >
                  Tên môn học
                </label>
                <input
                  id="subject-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="VD: Software Development Project"
                  className="mt-1.5 w-full rounded-xl border border-sage-border bg-mist/60 px-3.5 py-2 text-sm text-ink outline-none focus:border-moss focus:bg-paper"
                />
              </div>

              <div>
                <label
                  htmlFor="subject-desc"
                  className="block text-sm font-medium text-ink"
                >
                  Mô tả ngắn
                </label>
                <textarea
                  id="subject-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ghi chú ngắn..."
                  className="mt-1.5 w-full rounded-xl border border-sage-border bg-mist/60 px-3.5 py-2 text-sm text-ink outline-none focus:border-moss focus:bg-paper"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-xl border border-sage-border bg-paper px-4 py-2 text-sm font-medium text-ink-soft hover:bg-sage-tint"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-moss px-4 py-2 text-sm font-semibold text-white hover:bg-moss-hover"
                >
                  Lưu môn học
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
