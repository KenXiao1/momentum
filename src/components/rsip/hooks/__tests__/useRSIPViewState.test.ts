import { createTranslator } from '../../../../i18n/translate';
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { RSIPMeta, RSIPNode } from '../../../../types';
import { useRSIPViewState } from '../useRSIPViewState';
import { createNode } from './testHelpers';

vi.mock('../../../../i18n', () => ({
  useI18n: () => ({
    language: 'en',
    t: createTranslator('en'),
  }),
}));

const NOW = new Date('2026-07-16T10:20:30.000Z');

function renderState(nodes: RSIPNode[], meta: RSIPMeta) {
  return renderHook(() => useRSIPViewState({ nodes, meta }));
}

describe('useRSIPViewState daily creation limit', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('blocks strict-mode creation from a committed node when metadata drifted', () => {
    const { result } = renderState(
      [createNode({ id: 'committed-today', createdAt: NOW })],
      { allowMultiplePerDay: false },
    );

    expect(result.current.canAddToday).toBe(false);
  });

  it('keeps free mode open even when a node was committed today', () => {
    const { result } = renderState(
      [createNode({ id: 'committed-today', createdAt: NOW })],
      { allowMultiplePerDay: true },
    );

    expect(result.current.canAddToday).toBe(true);
  });

  it('uses the newest persisted fact from metadata or node creation time', () => {
    const yesterday = new Date(NOW);
    yesterday.setDate(yesterday.getDate() - 1);

    const oldOnly = renderState([createNode({ createdAt: yesterday })], {
      allowMultiplePerDay: false,
      lastAddedAt: yesterday,
    });
    const freshMeta = renderState([], {
      allowMultiplePerDay: false,
      lastAddedAt: NOW,
    });

    expect(oldOnly.result.current.canAddToday).toBe(true);
    expect(freshMeta.result.current.canAddToday).toBe(false);
  });
});

describe('useRSIPViewState create draft', () => {
  it('resets every create field after an add except the chosen parent', () => {
    const { result } = renderState([], { allowMultiplePerDay: true });

    act(() => {
      result.current.setSelectedParentId('parent-1');
      result.current.setSelectedGroupId('group-1');
      result.current.setTitle('Title');
      result.current.setRule('Rule');
      result.current.setCreateUseTimer(true);
      result.current.setCreateTimerMinutes(45);
      result.current.setCreateType('habit');
      result.current.setCreateEmoji('🔄');
      result.current.setCreateIsPassive(true);
    });
    act(() => result.current.resetCreateDraft());

    expect(result.current).toMatchObject({
      selectedParentId: 'parent-1',
      selectedGroupId: undefined,
      title: '',
      rule: '',
      createUseTimer: false,
      createTimerMinutes: 15,
      createType: 'policy',
      createEmoji: '📜',
      createIsPassive: false,
    });
  });

  it('issues a fresh focus request even for the same node', () => {
    const { result } = renderState([], {});
    expect(result.current.focusRequest).toBeNull();

    act(() => result.current.requestFocus('node-1'));
    const first = result.current.focusRequest;
    act(() => result.current.requestFocus('node-1'));

    expect(first).toEqual({ nodeId: 'node-1', nonce: 1 });
    expect(result.current.focusRequest).toEqual({ nodeId: 'node-1', nonce: 2 });
  });
});
