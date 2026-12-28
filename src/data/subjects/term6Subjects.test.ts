import { describe, expect, it } from 'vitest';
import { BUILT_IN_SUBJECTS, mma301Subject, sdn302Subject } from './index';

describe('Term 6 roadmap subjects (MMA301 & SDN302)', () => {
  it('registers MMA301 and SDN302 in BUILT_IN_SUBJECTS under term-6', () => {
    const ids = BUILT_IN_SUBJECTS.map((s) => s.id);
    expect(ids).toContain('mma301');
    expect(ids).toContain('sdn302');
    expect(mma301Subject.termId).toBe('term-6');
    expect(sdn302Subject.termId).toBe('term-6');
    expect(mma301Subject.mode).toBe('roadmap');
    expect(sdn302Subject.mode).toBe('roadmap');
  });

  it('defines 10 ordered milestones with unique IDs, topics, and practice tasks for each subject', () => {
    for (const subject of [mma301Subject, sdn302Subject]) {
      expect(subject.roadmap).toBeDefined();
      const milestones = subject.roadmap!.milestones;
      expect(milestones).toHaveLength(10);

      const ids = new Set(milestones.map((m) => m.id));
      expect(ids.size).toBe(10);

      milestones.forEach((m, index) => {
        expect(m.order).toBe(index + 1);
        expect(m.title.trim().length).toBeGreaterThan(0);
        expect(m.sessionsLabel.trim().length).toBeGreaterThan(0);
        expect(m.topics.length).toBeGreaterThan(0);
        expect(m.practiceTask.trim().length).toBeGreaterThan(0);
      });
    }
  });
});
