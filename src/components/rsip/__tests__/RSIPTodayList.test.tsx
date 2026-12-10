import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import type { RSIPNode, RSIPNodeGroup } from '../../../types';
import { RSIPTodayList } from '../RSIPTodayList';

const now = new Date('2026-03-10T20:00:00');
const yesterday = new Date('2026-03-09T21:00:00');
const createdAt = new Date('2026-03-01T00:00:00');

const sleep: RSIPNode = {
  id: 'sleep',
  title: 'Sleep early',
  rule: 'In bed by 23:00',
  sortOrder: 0,
  createdAt,
  stabilityPhase: 'E0',
  consecutiveExecutions: 3,
  lastExecutedAt: yesterday,
};
const screens: RSIPNode = {
  id: 'screens',
  parentId: 'sleep',
  title: 'No screens',
  rule: 'Phone away at 22:30',
  sortOrder: 1,
  createdAt,
};
const read: RSIPNode = {
  id: 'read',
  title: 'Read',
  rule: 'Ten pages after dinner',
  sortOrder: 2,
  createdAt,
  lastExecutedAt: now,
};
const meditate: RSIPNode = {
  id: 'meditate',
  title: 'Meditate',
  rule: 'Five minutes on waking',
  sortOrder: 3,
  createdAt,
  stabilityPhase: 'E2',
  reinforcementLevel: 2,
};

function renderList(
  nodes: RSIPNode[],
  groups: RSIPNodeGroup[] = [],
  onReinforce: ((nodeId: string) => void) | undefined = vi.fn(),
) {
  const handlers = {
    onMarkExecuted: vi.fn(),
    onMarkViolated: vi.fn(),
    onReinforce,
  };
  render(
    <I18nProvider>
      <RSIPTodayList nodes={nodes} groups={groups} now={now} {...handlers} />
    </I18nProvider>,
  );
  return handlers;
}

const row = (title: string) =>
  screen.getByRole('heading', { name: title }).closest('li') as HTMLElement;

describe('RSIPTodayList', () => {
  it('lists only the policies with nothing on record today', () => {
    renderList([sleep, screens, read]);

    expect(screen.getByText('2 left to mark · 1 kept')).toBeVisible();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(
      screen.queryByRole('heading', { name: 'Read' }),
    ).not.toBeInTheDocument();
  });

  it('shows the streak and what a violation would remove', () => {
    renderList([sleep, screens]);

    expect(within(row('Sleep early')).getByText(/3-day streak/)).toBeVisible();
    expect(
      within(row('Sleep early')).getByText(
        /4 more days in a row to reach Stable/,
      ),
    ).toBeVisible();
    expect(
      within(row('Sleep early')).getByText(
        'A violation removes this and 1 other policies.',
      ),
    ).toBeVisible();
    expect(
      within(row('No screens')).getByText('A violation removes this policy.'),
    ).toBeVisible();
  });

  it('says a reinforced policy survives a violation', () => {
    renderList([meditate]);

    expect(
      within(row('Meditate')).getByText(
        'Reinforced ×2: a violation uses up one layer and the policy stays.',
      ),
    ).toBeVisible();
  });

  it('records keeping or breaking a policy', () => {
    const { onMarkExecuted, onMarkViolated } = renderList([sleep]);

    fireEvent.click(
      within(row('Sleep early')).getByRole('button', { name: 'Kept it today' }),
    );
    fireEvent.click(
      within(row('Sleep early')).getByRole('button', { name: /Violate/ }),
    );

    expect(onMarkExecuted).toHaveBeenCalledWith('sleep');
    expect(onMarkViolated).toHaveBeenCalledWith(sleep);
  });

  it('offers reinforcement for internalized policies only', () => {
    const { onReinforce } = renderList([sleep, meditate]);

    expect(
      within(row('Sleep early')).queryByRole('button', {
        name: 'Reinforce +1',
      }),
    ).not.toBeInTheDocument();
    fireEvent.click(
      within(row('Meditate')).getByRole('button', { name: 'Reinforce +1' }),
    );

    expect(onReinforce).toHaveBeenCalledWith('meditate');
  });

  it('says when everything is marked', () => {
    renderList([read]);

    expect(
      screen.getByText('Everything is marked for today. See you tomorrow.'),
    ).toBeVisible();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
