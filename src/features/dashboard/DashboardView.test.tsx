import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DashboardView } from './DashboardView';
import { storageService } from '../../services/storage';
import { mma301Subject } from '../../data/subjects/mma301';

describe('DashboardView multi-term & compact layout', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults to Kỳ 6 roadmap subjects (MMA301, SDN302) without welcome banner or action buttons, and shows Hoàn thành when mastered', () => {
    for (const m of mma301Subject.roadmap!.milestones) {
      storageService.setMilestoneStatus('mma301', m.id, 'mastered');
    }

    render(
      <MemoryRouter>
        <DashboardView />
      </MemoryRouter>
    );

    expect(screen.queryByText(/chào mừng em/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/chưa có bài học nào/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /bắt đầu ôn ngay/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /sổ tay câu sai/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /thêm môn học/i })
    ).not.toBeInTheDocument();

    expect(screen.getByRole('button', { name: /kỳ 6/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /kỳ 5/i })).toBeInTheDocument();

    expect(screen.getByText('MMA301')).toBeInTheDocument();
    expect(screen.getByText('10/10 mốc')).toBeInTheDocument();
    expect(screen.getByText('Hoàn thành')).toBeInTheDocument();

    expect(screen.getByText('SDN302')).toBeInTheDocument();
    expect(screen.getByText('0/10 mốc')).toBeInTheDocument();
    expect(screen.getByText('HTTP/HTTPS & Node.js Fundamentals')).toBeInTheDocument();
  });

  it('switches to Kỳ 5 and opens exam schedule', () => {
    render(
      <MemoryRouter>
        <DashboardView />
      </MemoryRouter>
    );

    // Switch to Kỳ 5
    fireEvent.click(screen.getByRole('button', { name: /kỳ 5/i }));

    expect(screen.getAllByText('SWR302').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Software Requirements')).toBeInTheDocument();
    expect(screen.getByText('SWR-PDF')).toBeInTheDocument();
    expect(screen.getByText('0/19')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /xem lịch thi/i }));
    expect(
      screen.getByRole('dialog', { name: /lịch thi của xuân nhi/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /đóng lịch thi/i }));
  });
});
