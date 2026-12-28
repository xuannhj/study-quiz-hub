import { describe, expect, it } from 'vitest';
import { createStorageService, STORAGE_KEY } from './storageService';
import type { Subject } from '../../types/study';

function makeMemoryStorage(initial?: Record<string, string>): Storage {
  const store = new Map<string, string>(
    initial ? Object.entries(initial) : []
  );
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

const sampleSubjects: Subject[] = [
  {
    id: 'mma301',
    code: 'MMA301',
    name: 'Mobile',
    description: '',
    termId: 'term-6',
    mode: 'roadmap',
    chapters: [],
    questions: [],
    examPacks: [],
  },
];

describe('roadmap persistence in storageService', () => {
  it('hydrates legacy payloads without roadmapProgressBySubject safely', () => {
    const legacyJson = JSON.stringify({
      version: 1,
      customSubjects: [],
      subjectExtensions: {},
      progressBySubject: {
        swr302: {
          subjectId: 'swr302',
          completedChapterIds: ['ch-1'],
          bookmarkedQuestionIds: [],
          wrongQuestionStats: {},
          attempts: [],
        },
      },
      notes: [],
    });

    const storage = makeMemoryStorage({ [STORAGE_KEY]: legacyJson });
    const svc = createStorageService(sampleSubjects, storage);

    expect(svc.getRoadmapProgress('mma301')).toEqual({});
    expect(svc.getProgress('swr302').completedChapterIds).toEqual(['ch-1']);
  });

  it('updates milestone status without clobbering note or practiceLink', () => {
    const storage = makeMemoryStorage();
    const svc = createStorageService(sampleSubjects, storage);

    svc.saveMilestoneDetails('mma301', 'm1', {
      note: 'Đã cài Expo Go',
      practiceLink: 'https://github.com/example/m1',
    });
    const updated = svc.setMilestoneStatus('mma301', 'm1', 'in_progress');

    expect(updated.m1.status).toBe('in_progress');
    expect(updated.m1.note).toBe('Đã cài Expo Go');
    expect(updated.m1.practiceLink).toBe('https://github.com/example/m1');
    expect(updated.m1.updatedAt).toBeTruthy();
  });

  it('saves milestone details independently without affecting sibling milestones', () => {
    const storage = makeMemoryStorage();
    const svc = createStorageService(sampleSubjects, storage);

    svc.setMilestoneStatus('mma301', 'm2', 'mastered');
    const afterM1 = svc.saveMilestoneDetails('mma301', 'm1', {
      note: 'Note M1',
    });

    expect(afterM1.m1.status).toBe('not_started');
    expect(afterM1.m1.note).toBe('Note M1');
    expect(afterM1.m1.practiceLink).toBe('');
    expect(afterM1.m2.status).toBe('mastered');
  });
});
