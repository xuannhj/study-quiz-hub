export type StudySectionType = 'concept' | 'comparison' | 'keywords' | 'exam_tip';

export interface StudySection {
  id: string;
  type: StudySectionType;
  title: string;
  content: string;
}

export interface Chapter {
  id: string;
  order: number;
  title: string;
  summary: string;
  sections: StudySection[];
}

export type QuestionSource = 'slide-generated' | 'imported';
export type ExamTarget = 'quiz' | 'final' | 'both';
export type QuestionDifficulty = 'remember' | 'understand' | 'scenario';
export type QuestionType = 'single' | 'multiple';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  subjectId: string;
  chapterId: string;
  source: QuestionSource;
  examTarget: ExamTarget;
  difficulty: QuestionDifficulty;
  type: QuestionType;
  prompt: string;
  imageUrl?: string;
  imageCaption?: string;
  options: QuestionOption[];
  correctOptionIds: string[];
  explanation: string;
}

export type ExamCategory = 'chapter' | 'quiz' | 'final' | 'mistake';

export interface ExamPack {
  id: string;
  subjectId: string;
  category: ExamCategory;
  title: string;
  description?: string;
  durationMinutes: number;
  questionCount: number;
  chapterIds: string[];
  fixedQuestionIds?: string[];
  passScorePercent: number;
}

export interface PracticalExamSheet {
  pageNumber: number;
  title: string;
  url: string;
}

export interface PracticalExam {
  id: string;
  semester: string;
  title: string;
  code: string;
  description: string;
  durationMinutes: number;
  scenarioSummary?: string;
  requirements: string[];
  images: PracticalExamSheet[];
  materialsZipUrl?: string;
  solutionTips?: string[];
}

export type TermStatus = 'active' | 'archived' | 'upcoming';

export interface TermConfig {
  id: string;
  label: string;
  shortLabel: string;
  status: TermStatus;
  order: number;
}

export type SubjectMode = 'quiz' | 'roadmap' | 'hybrid';

export interface RoadmapResourceLink {
  label: string;
  url: string;
}

export interface RoadmapMilestone {
  id: string;
  order: number;
  title: string;
  weekLabel?: string;
  sessionsLabel: string;
  topics: string[];
  practiceTask: string;
  codingSteps?: string[];
  codeExample?: string;
}

export interface SubjectRoadmapMeta {
  assessmentSummary: string;
  resources: RoadmapResourceLink[];
  milestones: RoadmapMilestone[];
}

export type MilestoneStatus = 'not_started' | 'in_progress' | 'mastered';

export interface MilestoneProgress {
  status: MilestoneStatus;
  note: string;
  practiceLink: string;
  updatedAt: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  description: string;
  termId?: string;
  mode?: SubjectMode;
  roadmap?: SubjectRoadmapMeta;
  chapters: Chapter[];
  questions: Question[];
  examPacks: ExamPack[];
  practicalExams?: PracticalExam[];
}

export interface WrongQuestionStat {
  wrongCount: number;
  lastWrongAt: string;
  mastered: boolean;
}

export type ExamMode = 'practice' | 'exam';

export interface ExamAnswerRecord {
  questionId: string;
  selectedOptionIds: string[];
  isCorrect: boolean;
}

export interface ExamAttempt {
  id: string;
  examPackId: string;
  examTitle: string;
  category: ExamCategory;
  mode: ExamMode;
  completedAt: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
  durationSpentSeconds: number;
  answers: ExamAnswerRecord[];
}

export interface ActiveExamQuestionSnapshot {
  questionId: string;
  optionOrder: string[];
}

export interface ActiveExamSession {
  id: string;
  subjectId: string;
  examPackId: string;
  examTitle: string;
  category: ExamCategory;
  mode: ExamMode;
  durationMinutes: number;
  passScorePercent: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  snapshots: ActiveExamQuestionSnapshot[];
  answers: Record<string, string[]>;
  checkedQuestionIds: string[];
  flaggedQuestionIds: string[];
  currentIndex: number;
  remainingSeconds: number;
  startedAt: string;
  updatedAt: string;
}

export interface UserSubjectProgress {
  subjectId: string;
  completedChapterIds: string[];
  bookmarkedQuestionIds: string[];
  wrongQuestionStats: Record<string, WrongQuestionStat>;
  attempts: ExamAttempt[];
  activeSession?: ActiveExamSession;
}

export interface CustomSubjectInput {
  code: string;
  name: string;
  description: string;
  termId?: string;
}

export interface SubjectExtensionData {
  chapters: Chapter[];
  questions: Question[];
  examPacks: ExamPack[];
}

export interface StudyNote {
  id: string;
  subjectId: string;
  questionId?: string;
  questionPrompt?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  isCompleted?: boolean;
}

export interface AppStoragePayload {
  version: number;
  customSubjects: Subject[];
  subjectExtensions: Record<string, SubjectExtensionData>;
  progressBySubject: Record<string, UserSubjectProgress>;
  roadmapProgressBySubject?: Record<string, Record<string, MilestoneProgress>>;
  notes?: StudyNote[];
}
