import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { RoadmapBoard } from './RoadmapBoard';
import { mma301Subject } from '../../data/subjects/mma301';
import { storageService } from '../../services/storage';

describe('RoadmapBoard', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders all 10 milestones in a compact table and cycles status with persistence', () => {
    render(
      <MemoryRouter>
        <RoadmapBoard subject={mma301Subject} />
      </MemoryRouter>
    );

    expect(screen.getByText('0/10 mốc đã nắm')).toBeInTheDocument();
    expect(screen.getByText('React Native & Expo Environment')).toBeInTheDocument();
    expect(screen.getByText('Gemini AI, Maps & Image Picker')).toBeInTheDocument();

    const firstStatusBtn = screen.getAllByRole('button', {
      name: /chưa học/i,
    })[0];
    fireEvent.click(firstStatusBtn);
    expect(storageService.getRoadmapProgress('mma301')['mma-m1'].status).toBe(
      'in_progress'
    );

    fireEvent.click(screen.getByRole('button', { name: /đang học/i }));
    expect(storageService.getRoadmapProgress('mma301')['mma-m1'].status).toBe(
      'mastered'
    );
    expect(screen.getByText('1/10 mốc đã nắm')).toBeInTheDocument();
  });

  it('expands inline practice/note row and saves details to storageService', () => {
    render(
      <MemoryRouter>
        <RoadmapBoard subject={mma301Subject} />
      </MemoryRouter>
    );

    const toggleButtons = screen.getAllByRole('button', {
      name: /ghi chú \/ lab/i,
    });
    fireEvent.click(toggleButtons[0]);

    expect(
      screen.getByText(/khởi tạo project expo mới/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/các bước code/i)).toBeInTheDocument();
    expect(screen.getByText(/code mẫu tham khảo/i)).toBeInTheDocument();
    expect(screen.getByText(/Tuần 5 · T2/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/link bài tập \/ repo/i), {
      target: { value: 'https://github.com/nhi/mma-m1' },
    });
    fireEvent.change(screen.getByLabelText(/ghi chú cá nhân/i), {
      target: { value: 'Đã chạy được trên Android Emulator' },
    });
    fireEvent.click(screen.getByRole('button', { name: /lưu ghi chú/i }));

    const saved = storageService.getRoadmapProgress('mma301')['mma-m1'];
    expect(saved.practiceLink).toBe('https://github.com/nhi/mma-m1');
    expect(saved.note).toBe('Đã chạy được trên Android Emulator');
  });
});
