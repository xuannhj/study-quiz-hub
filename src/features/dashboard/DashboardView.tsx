import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, BookMarked, Play, Plus, Search, X } from 'lucide-react';
import { storageService } from '../../services/storage';
import { CLOUD_SYNC_EVENT } from '../../services/firebase/syncService';
import { createDynamicExamPack } from '../../services/exam/examEngine';
import type { Subject } from '../../types/study';
import type { ExamLaunchState } from '../exam/types';
import { FireflyJarCard } from '../../components/FireflyJarCard';
import { ExamScheduleWidget } from '../../components/ExamScheduleWidget';
import { useActiveStudyTracker } from '../../components/StudyStreakWidget';
import { pickSingleMotivationHeadline } from '../../services/studyCompanion';
import {
  computeDaysUntilExamDate,
  getUpcomingPrimaryExams,
} from '../../data/examSchedule';
import {
  COURSE_GROUPS,
  getSubjectCourseGroup,
  type CourseGroup,
} from '../../utils/courseGrouping';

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

  const stats = useActiveStudyTracker();
  const upcoming = getUpcomingPrimaryExams();
  const nearestExamDays =
    upcoming.length > 0 ? computeDaysUntilExamDate(upcoming[0].date) : null;

  const [headline] = useState(() =>
    pickSingleMotivationHeadline(stats, nearestExamDays)
  );

  const subjectSummaries = subjects.map((subject) => {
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
    const completedChapters = progress.completedChapterIds.length;
    const totalChapters = subject.chapters.length;
    const progressPercent =
      totalChapters > 0
        ? Math.round((completedChapters / totalChapters) * 100)
        : 0;
    const nextChapter =
      subject.chapters.find(
        (ch) => !progress.completedChapterIds.includes(ch.id)
      ) ?? subject.chapters[0];

    return {
      subject,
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
    storageService.createSubject({ code, name, description });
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

  const subMetaLine = primaryReviewTarget
    ? `${primaryReviewTarget.wrongCount} câu cần ôn lại · ~${Math.max(
        1,
        Math.ceil(primaryReviewTarget.wrongCount * 0.5)
      )} phút`
    : fallbackStudyTarget?.nextChapter
      ? `${fallbackStudyTarget.nextChapter.title} · ~10 phút`
      : 'Chưa có bài học nào';

  return (
    <div className="space-y-6">
      {/* Primary Action Card + Compact Exam Timetable (Left) & Daily Goal / Firefly Jar (Right) */}
      <section className="grid gap-4 lg:grid-cols-3 items-stretch">
        <div className="lg:col-span-2 rounded-3xl border border-sage-border bg-paper p-6 shadow-cozy flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
              {headline}
            </h1>
            <p className="text-xs sm:text-sm text-ink-soft">{subMetaLine}</p>
          </div>

          <ExamScheduleWidget />

          <div className="flex items-center gap-2.5">
            {primaryReviewTarget ? (
              <button
                type="button"
                onClick={handleQuickReview}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-moss px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-moss-hover transition-colors"
              >
                <Play className="h-4 w-4 fill-current" />
                Bắt đầu ôn ngay
              </button>
            ) : (
              <Link
                to={quickStudyUrl}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-moss px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-moss-hover transition-colors"
              >
                <Play className="h-4 w-4 fill-current" />
                Bắt đầu ôn ngay
              </Link>
            )}

            <Link
              to="/mistakes"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-sage-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink-soft hover:bg-sage-tint hover:text-ink transition-colors shadow-sm"
              title="Mở sổ tay câu sai & Flashcard"
            >
              <BookMarked className="h-4 w-4 text-blossom-ink" />
              <span className="hidden sm:inline">Sổ tay câu sai</span>
            </Link>

            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              aria-label="Thêm môn học"
              title="Thêm môn học"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-sage-border bg-paper text-ink-soft hover:bg-sage-tint hover:text-ink transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <FireflyJarCard stats={stats} />
      </section>

      {/* Subject Category Tabs (Clean FER - SWR - SWT Segmented Control) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-paper border border-sage-border shadow-soft">
          {COURSE_GROUPS.map((tab) => {
            const count =
              tab.id === 'all'
                ? subjectSummaries.length
                : subjectSummaries.filter(
                    (s) =>
                      getSubjectCourseGroup(s.subject.id, s.subject.code) === tab.id
                  ).length;
            const isActive = selectedCourseGroup === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCourseGroup(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-moss text-white shadow-sm'
                    : 'text-ink-soft hover:text-ink hover:bg-mist/70'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-white/20 text-white' : 'bg-mist-deep text-ink-soft'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {subjectsNeedingReview > 0 && (
            <button
              type="button"
              onClick={() =>
                setFilterMode((prev) => (prev === 'review' ? 'all' : 'review'))
              }
              className={`rounded-2xl px-3.5 py-2 text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                filterMode === 'review'
                  ? 'bg-firefly text-ink shadow-sm'
                  : 'border border-sage-border bg-paper text-ink-soft hover:bg-sage-tint'
              }`}
            >
              <AlertCircle className="h-3.5 w-3.5 text-wood" />
              Cần ôn lại ({subjectsNeedingReview})
            </button>
          )}

          <div className="relative min-w-[160px] sm:min-w-[200px]">
            <Search className="h-4 w-4 text-ink-soft/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm nhanh môn..."
              className="w-full rounded-2xl border border-sage-border bg-paper pl-9 pr-3 py-1.5 text-xs sm:text-sm text-ink placeholder:text-ink-soft/60 outline-none focus:border-moss focus:ring-2 focus:ring-moss/15 transition-all"
            />
          </div>
        </div>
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
                <th className="hidden md:table-cell w-32 px-3 py-2.5 text-center">Cần ôn</th>
                <th className="w-28 px-3 py-2.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-border/50 bg-paper">
              {filtered.map(
                (
                  {
                    subject,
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
                  const hoverSummary = `${subject.questions.length} câu hỏi · ${quizCount} bài Quiz · ${finalCount} đề Thi thử`;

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
                            {completedChapters}/{totalChapters}
                          </span>
                        </div>
                      </td>

                      <td className="hidden md:table-cell px-3 py-2.5 text-center whitespace-nowrap">
                        {wrongCount > 0 ? (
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
