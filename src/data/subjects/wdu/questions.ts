import type { Question } from '../../../types/study';
import { mooc1Questions } from './mooc1Questions';
import { mooc2Questions } from './mooc2Questions';
import { mooc3Questions } from './mooc3Questions';
import { mooc4Questions } from './mooc4Questions';
import { mooc5Questions } from './mooc5Questions';

export const wduQuestions: Question[] = [
  ...mooc1Questions,
  ...mooc2Questions,
  ...mooc3Questions,
  ...mooc4Questions,
  ...mooc5Questions,
];
