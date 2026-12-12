import type { ExamPack } from '../../../types/study';
import { mooc1Questions } from './mooc1Questions';
import { mooc2Questions } from './mooc2Questions';
import { mooc3Questions } from './mooc3Questions';
import { mooc4Questions } from './mooc4Questions';
import { mooc5Questions } from './mooc5Questions';

const ALL_WDU_CHAPTERS = ['wdu-ch1', 'wdu-ch2', 'wdu-ch3', 'wdu-ch4', 'wdu-ch5'];

export const wduExamPacks: ExamPack[] = [
  {
    id: 'wdu-quiz-1',
    subjectId: 'wdu',
    category: 'quiz',
    title: 'Luyện Tập MOOC 1: Principles, Perception & Heuristics (47 câu)',
    description:
      'Trọn bộ 47 câu Coursera MOOC 1 đã đối chiếu đáp án: 4 yếu tố UX, Perception, Norman Stages of Action, Affordance/Signifier & 10 Heuristics.',
    durationMinutes: 45,
    questionCount: mooc1Questions.length,
    chapterIds: ['wdu-ch1'],
    fixedQuestionIds: mooc1Questions.map((q) => q.id),
    passScorePercent: 60,
  },
  {
    id: 'wdu-quiz-2',
    subjectId: 'wdu',
    category: 'quiz',
    title: 'Luyện Tập MOOC 2: Understanding User Needs (38 câu)',
    description:
      'Trọn bộ 38 câu Coursera MOOC 2 đã đối chiếu đáp án: Qualitative Research, Scoping, Semi-structured Interview, Observation & Affinity Wall.',
    durationMinutes: 40,
    questionCount: mooc2Questions.length,
    chapterIds: ['wdu-ch2'],
    fixedQuestionIds: mooc2Questions.map((q) => q.id),
    passScorePercent: 60,
  },
  {
    id: 'wdu-quiz-3',
    subjectId: 'wdu',
    category: 'quiz',
    title: 'Luyện Tập MOOC 3: Evaluating Designs with Users (40 câu)',
    description:
      'Trọn bộ 40 câu Coursera MOOC 3 đã đối chiếu đáp án: Formative vs. Benchmark, Recruiting, Task Design, Think-Aloud, Moderator & User Test Report.',
    durationMinutes: 40,
    questionCount: mooc3Questions.length,
    chapterIds: ['wdu-ch3'],
    fixedQuestionIds: mooc3Questions.map((q) => q.id),
    passScorePercent: 60,
  },
  {
    id: 'wdu-quiz-4',
    subjectId: 'wdu',
    category: 'quiz',
    title: 'Luyện Tập MOOC 4: UX Design — From Concept to Prototype (59 câu)',
    description:
      'Trọn bộ 59 câu Coursera MOOC 4 đã đối chiếu đáp án: Ideation, Sketching, Personas, Scenarios, QOC, Inputs/Outputs, Lo-fi/Hi-fi Prototype & Gulf of Execution/Evaluation.',
    durationMinutes: 60,
    questionCount: mooc4Questions.length,
    chapterIds: ['wdu-ch4'],
    fixedQuestionIds: mooc4Questions.map((q) => q.id),
    passScorePercent: 60,
  },
  {
    id: 'wdu-quiz-5',
    subjectId: 'wdu',
    category: 'quiz',
    title: 'Luyện Tập MOOC 5: UX Research at Scale (61 câu)',
    description:
      'Trọn bộ 61 câu Coursera MOOC 5 đã đối chiếu đáp án: Survey Errors, Sampling, Question Writing, Analytics, Remote & A/B Testing.',
    durationMinutes: 60,
    questionCount: mooc5Questions.length,
    chapterIds: ['wdu-ch5'],
    fixedQuestionIds: mooc5Questions.map((q) => q.id),
    passScorePercent: 60,
  },
  {
    id: 'wdu-final-1',
    subjectId: 'wdu',
    category: 'final',
    title: 'Đề Thi Thử FE (50 Câu Ngẫu Nhiên từ 5 MOOC)',
    description:
      'Mô phỏng đúng cấu trúc Final Exam WDU203c (50 câu / 60 phút) bốc ngẫu nhiên từ ngân hàng 245 câu Coursera của 5 MOOC.',
    durationMinutes: 60,
    questionCount: 50,
    chapterIds: ALL_WDU_CHAPTERS,
    passScorePercent: 60,
  },
];
