import type { Subject } from '../../types/study';
import { swrSubject } from './swr';
import { swrPdfSubject } from './swr-pdf';
import { swrPastSubject } from './swr-past';
import { fer202Subject } from './fer202';
import { fer202PastSubject } from './fer202-past';
import { swtSubject } from './swt';
import { swtPastSubject } from './swt-past';
import { wduSubject } from './wdu';
import { wduPastSubject } from './wdu-past';
import { mma301Subject } from './mma301';
import { sdn302Subject } from './sdn302';

export const BUILT_IN_SUBJECTS: Subject[] = [
  mma301Subject,
  sdn302Subject,
  swrSubject,
  swrPastSubject,
  swrPdfSubject,
  swtSubject,
  swtPastSubject,
  fer202Subject,
  fer202PastSubject,
  wduSubject,
  wduPastSubject,
];

export {
  mma301Subject,
  sdn302Subject,
  swrSubject,
  swrPastSubject,
  swtSubject,
  swtPastSubject,
  fer202Subject,
  fer202PastSubject,
  wduSubject,
  wduPastSubject,
};


