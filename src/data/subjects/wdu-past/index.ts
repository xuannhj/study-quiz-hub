import type { Subject } from '../../../types/study';
import { wduPastMeta } from './subject';
import { wduPastChapters } from './chapters';
import { wduPastQuestions } from './questions';
import { wduPastExamPacks } from './exams';

export const wduPastSubject: Subject = {
  ...wduPastMeta,
  chapters: wduPastChapters,
  questions: wduPastQuestions,
  examPacks: wduPastExamPacks,
};

export { wduPastMeta, wduPastChapters, wduPastQuestions, wduPastExamPacks };
