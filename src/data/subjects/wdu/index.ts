import type { Subject } from '../../../types/study';
import { wduMeta } from './subject';
import { wduChapters } from './chapters';
import { wduQuestions } from './questions';
import { wduExamPacks } from './exams';

export const wduSubject: Subject = {
  ...wduMeta,
  chapters: wduChapters,
  questions: wduQuestions,
  examPacks: wduExamPacks,
};

export { wduMeta, wduChapters, wduQuestions, wduExamPacks };
