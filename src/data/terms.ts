import type { Subject, TermConfig } from '../types/study';

export const DEFAULT_LEGACY_TERM_ID = 'term-5';

export const TERMS: TermConfig[] = [
  {
    id: 'term-6',
    label: 'Kỳ 6',
    shortLabel: 'Kỳ 6',
    status: 'active',
    order: 1,
  },
  {
    id: 'term-5',
    label: 'Kỳ 5',
    shortLabel: 'Kỳ 5',
    status: 'archived',
    order: 2,
  },
];

export function getDefaultTermId(): string {
  const active = TERMS.find((t) => t.status === 'active');
  return active?.id ?? TERMS[0]?.id ?? DEFAULT_LEGACY_TERM_ID;
}

export function getSubjectTermId(subject: Subject): string {
  return subject.termId ?? DEFAULT_LEGACY_TERM_ID;
}

export function getSubjectsForTerm(
  subjects: readonly Subject[],
  termId: string
): Subject[] {
  return subjects.filter((s) => getSubjectTermId(s) === termId);
}
