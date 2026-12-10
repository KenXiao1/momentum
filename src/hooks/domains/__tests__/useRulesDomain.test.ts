import type { SafelySaveChains } from '../useChainsDomain';
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AppState } from '../../../types';
import {
  createAppState,
  createLocalStorageMock,
  createUnitChain,
} from '../../../test/factories';
import { createTranslator } from '../../../i18n/translate';
import { logger } from '../../../utils/logger';
import { toast } from '../../../utils/toast';
import { useRulesDomain } from '../useRulesDomain';

const t = createTranslator('en');

/** RULES_DOMAIN entries the real logger records after this call. */
function captureRulesLogs() {
  const before = logger.getLogs(undefined, 'RULES_DOMAIN').length;
  return () => logger.getLogs(undefined, 'RULES_DOMAIN').slice(before);
}

/** Error toasts the real toast store publishes after this call. */
function captureErrorToasts() {
  const messages: string[] = [];
  const unsubscribe = toast.subscribe((message) => {
    if (message.kind === 'error') messages.push(message.message);
  });
  return { messages, unsubscribe };
}

function createStateContainer(initial: AppState) {
  let state = initial;
  const setState = vi.fn(
    (update: AppState | ((prev: AppState) => AppState)) => {
      state =
        typeof update === 'function'
          ? (update as (prev: AppState) => AppState)(state)
          : update;
    },
  );
  return {
    getState: () => state,
    setState,
  };
}

function flushPromises() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

describe('useRulesDomain', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should handle auxiliary failure by resetting streak and incrementing failures', async () => {
    const chain = createUnitChain({
      id: 'chain-1',
      auxiliaryStreak: 4,
      auxiliaryFailures: 1,
    });
    const unaffected = createUnitChain({
      id: 'chain-9',
      auxiliaryStreak: 7,
      auxiliaryFailures: 3,
    });
    const stateRef = createStateContainer(
      createAppState({
        chains: [chain, unaffected],
        scheduledSessions: [
          {
            chainId: chain.id,
            scheduledAt: new Date(),
            expiresAt: new Date(Date.now() + 10000),
            auxiliarySignal: 'signal',
          },
          {
            chainId: unaffected.id,
            scheduledAt: new Date(),
            expiresAt: new Date(Date.now() + 10000),
            auxiliarySignal: 'keep-me',
          },
        ],
      }),
    );
    const storage = createLocalStorageMock({
      removeScheduledSession: vi.fn(async () => undefined),
    });
    const safelySaveChains = vi.fn<SafelySaveChains>(async () => undefined);
    const setShowAuxiliaryJudgment = vi.fn();

    const { result } = renderHook(() =>
      useRulesDomain({
        state: stateRef.getState(),
        setState: stateRef.setState,
        storage,
        safelySaveChains,
        setShowAuxiliaryJudgment,
        t,
      }),
    );

    act(() => {
      result.current.handleAuxiliaryJudgmentFailure(chain.id);
    });

    expect(safelySaveChains).toHaveBeenCalledTimes(1);
    const updatedChains = safelySaveChains.mock.calls[0]?.[0];
    expect(
      updatedChains?.find((item) => item.id === chain.id)?.auxiliaryStreak,
    ).toBe(0);
    expect(
      updatedChains?.find((item) => item.id === chain.id)?.auxiliaryFailures,
    ).toBe(2);
    // Only the judged chain is uploaded; a stale copy of another chain must
    // not overwrite changes made to it elsewhere.
    expect(updatedChains?.map((item) => item.id)).toEqual([chain.id]);
    expect(storage.removeScheduledSession).toHaveBeenCalledWith(chain.id);
    expect(stateRef.getState().scheduledSessions).toEqual([
      expect.objectContaining({ chainId: unaffected.id }),
    ]);
    expect(setShowAuxiliaryJudgment).toHaveBeenCalledWith(null);
  });

  it('should allow auxiliary exception rule and persist updates', () => {
    const chain = createUnitChain({ id: 'chain-2', auxiliaryExceptions: [] });
    const untouched = createUnitChain({
      id: 'chain-8',
      auxiliaryExceptions: ['untouched'],
    });
    const stateRef = createStateContainer(
      createAppState({
        chains: [chain, untouched],
        scheduledSessions: [
          {
            chainId: chain.id,
            scheduledAt: new Date(),
            expiresAt: new Date(Date.now() + 10000),
            auxiliarySignal: 'signal',
          },
          {
            chainId: untouched.id,
            scheduledAt: new Date(),
            expiresAt: new Date(Date.now() + 10000),
            auxiliarySignal: 'keep',
          },
        ],
      }),
    );
    const storage = createLocalStorageMock({
      removeScheduledSession: vi.fn(async () => undefined),
    });
    const safelySaveChains = vi.fn<SafelySaveChains>(async () => undefined);
    const setShowAuxiliaryJudgment = vi.fn();

    const { result } = renderHook(() =>
      useRulesDomain({
        state: stateRef.getState(),
        setState: stateRef.setState,
        storage,
        safelySaveChains,
        setShowAuxiliaryJudgment,
        t,
      }),
    );

    act(() => {
      result.current.handleAuxiliaryJudgmentAllow(
        chain.id,
        'new-exception-rule',
      );
    });

    const updatedChains = safelySaveChains.mock.calls[0]?.[0];
    expect(() =>
      result.current.handleAuxiliaryJudgmentAllow(
        chain.id,
        'new-exception-rule-2',
      ),
    ).not.toThrow();
    expect(
      updatedChains?.find((item) => item.id === chain.id)?.auxiliaryExceptions,
    ).toEqual(['new-exception-rule']);
    expect(updatedChains?.map((item) => item.id)).toEqual([chain.id]);
    expect(storage.removeScheduledSession).toHaveBeenCalledWith(chain.id);
    expect(setShowAuxiliaryJudgment).toHaveBeenCalledWith(null);
  });

  it('reports a failed chain save and reloads the stored chains', async () => {
    const chain = createUnitChain({ id: 'chain-3', auxiliaryStreak: 4 });
    const stateRef = createStateContainer(createAppState({ chains: [chain] }));
    const storage = createLocalStorageMock({
      removeScheduledSession: vi.fn(async () => undefined),
      getActiveChains: vi.fn(async () => [chain]),
    });
    const safelySaveChains = vi.fn(async () => {
      throw new Error('save failed');
    });

    const rulesLogs = captureRulesLogs();
    const toasts = captureErrorToasts();

    const { result } = renderHook(() =>
      useRulesDomain({
        state: stateRef.getState(),
        setState: stateRef.setState,
        storage,
        safelySaveChains,
        setShowAuxiliaryJudgment: vi.fn(),
        t,
      }),
    );

    act(() => {
      result.current.handleAuxiliaryJudgmentFailure(chain.id);
    });
    // The judgment shows at once (optimistic update)...
    expect(stateRef.getState().chains[0]).toMatchObject({
      id: chain.id,
      auxiliaryStreak: 0,
      auxiliaryFailures: chain.auxiliaryFailures + 1,
    });
    await flushPromises();

    // ...and once the save fails, the user is told and the screen goes back
    // to what storage holds instead of showing an unsaved result.
    expect(toasts.messages).toEqual([
      t('useSafeSaveChains.saveFailedReloaded'),
    ]);
    toasts.unsubscribe();
    expect(storage.getActiveChains).toHaveBeenCalled();
    expect(stateRef.getState().chains).toEqual([chain]);
    expect(rulesLogs()).toEqual([
      expect.objectContaining({
        message: 'Failed to persist chains after failure judgment',
        context: { chainId: chain.id },
        error: expect.objectContaining({ message: 'save failed' }),
      }),
    ]);
  });

  it('logs failure context when persistence promises reject in failure-judgment flow', async () => {
    const chain = createUnitChain({ id: 'chain-3' });
    const stateRef = createStateContainer(createAppState({ chains: [chain] }));
    const storage = createLocalStorageMock({
      removeScheduledSession: vi.fn(async () => {
        throw new Error('session save failed');
      }),
    });
    const safelySaveChains = vi.fn(async () => {
      throw new Error('chain save failed');
    });

    const rulesLogs = captureRulesLogs();

    const { result } = renderHook(() =>
      useRulesDomain({
        state: stateRef.getState(),
        setState: stateRef.setState,
        storage,
        safelySaveChains,
        setShowAuxiliaryJudgment: vi.fn(),
        t,
      }),
    );

    act(() => {
      result.current.handleAuxiliaryJudgmentFailure(chain.id);
    });
    await flushPromises();

    expect(rulesLogs()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          message: 'Failed to persist chains after failure judgment',
          context: { chainId: chain.id },
          error: expect.objectContaining({ message: 'chain save failed' }),
        }),
        expect.objectContaining({
          message:
            'Failed to persist scheduled sessions after failure judgment',
          context: { chainId: chain.id },
          error: expect.objectContaining({ message: 'session save failed' }),
        }),
      ]),
    );
  });

  it('logs failure context when persistence promises reject in allow-judgment flow', async () => {
    const chain = createUnitChain({ id: 'chain-4' });
    const stateRef = createStateContainer(createAppState({ chains: [chain] }));
    const storage = createLocalStorageMock({
      removeScheduledSession: vi.fn(async () => {
        throw new Error('session save failed');
      }),
    });
    const safelySaveChains = vi.fn(async () => {
      throw new Error('chain save failed');
    });

    const rulesLogs = captureRulesLogs();

    const { result } = renderHook(() =>
      useRulesDomain({
        state: stateRef.getState(),
        setState: stateRef.setState,
        storage,
        safelySaveChains,
        setShowAuxiliaryJudgment: vi.fn(),
        t,
      }),
    );

    act(() => {
      result.current.handleAuxiliaryJudgmentAllow(chain.id, 'r1');
    });
    await flushPromises();

    expect(rulesLogs()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          message: 'Failed to persist chains after allow judgment',
          context: { chainId: chain.id },
          error: expect.objectContaining({ message: 'chain save failed' }),
        }),
        expect.objectContaining({
          message: 'Failed to persist scheduled sessions after allow judgment',
          context: { chainId: chain.id },
          error: expect.objectContaining({ message: 'session save failed' }),
        }),
      ]),
    );
  });
});
