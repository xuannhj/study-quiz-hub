import { describe, expect, it } from 'vitest';
import {
  TERMS,
  getDefaultTermId,
  getSubjectTermId,
  getSubjectsForTerm,
} from './terms';
import type { Subject } from '../types/study';

const makeSubject = (id: string, termId?: string): Subject => ({
  id,
  code: id.toUpperCase(),
  name: id,
  description: '',
  chapters: [],
  questions: [],
  examPacks: [],
  ...(termId ? { termId } : {}),
});

describe('terms registry', () => {
  it('defaults to the active term (term-6)', () => {
    expect(getDefaultTermId()).toBe('term-6');
    expect(TERMS.some((t) => t.id === 'term-5')).toBe(true);
  });

  it('falls back to term-5 when subject.termId is omitted', () => {
    const legacy = makeSubject('swr302');
    expect(getSubjectTermId(legacy)).toBe('term-5');
  });

  it('filters subjects by termId cleanly', () => {
    const subjects = [
      makeSubject('mma301', 'term-6'),
      makeSubject('sdn302', 'term-6'),
      makeSubject('wdu203c'),
    ];
    expect(getSubjectsForTerm(subjects, 'term-6').map((s) => s.id)).toEqual([
      'mma301',
      'sdn302',
    ]);
    expect(getSubjectsForTerm(subjects, 'term-5').map((s) => s.id)).toEqual([
      'wdu203c',
    ]);
  });
});
