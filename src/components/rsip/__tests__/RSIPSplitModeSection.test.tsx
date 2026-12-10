import { createTranslator } from '../../../i18n/translate';
import { fireEvent, render, screen } from '@testing-library/react';
import { useState, type ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { RSIPSplitModeSection } from '../RSIPSplitModeSection';
import type { SplitDraftItem } from '../rsipViewHelpers';

type SectionProps = ComponentProps<typeof RSIPSplitModeSection>;

const filled = (id: string, title: string): SplitDraftItem => ({
  id,
  title,
  rule: `${title} rule`,
  isPassive: false,
});

function Harness({
  initialItems,
  ...props
}: Partial<SectionProps> & { initialItems: SplitDraftItem[] }) {
  const [splitItems, setSplitItems] = useState(initialItems);
  return (
    <RSIPSplitModeSection
      splitMode={true}
      setSplitMode={vi.fn()}
      splitGoal=""
      setSplitGoal={vi.fn()}
      splitItems={splitItems}
      setSplitItems={setSplitItems}
      splitTemplateKeys={['sleep']}
      onApplySplitTemplate={vi.fn()}
      onAddSplitRow={vi.fn()}
      onSubmitSplit={vi.fn()}
      canAddToday={true}
      isStrictMode={false}
      t={createTranslator('en')}
      {...props}
    />
  );
}

describe('RSIPSplitModeSection', () => {
  it('delegates split-mode actions to the provided handlers', () => {
    const setSplitMode = vi.fn();
    const setSplitGoal = vi.fn();
    const onApplySplitTemplate = vi.fn();
    const onAddSplitRow = vi.fn();
    const onSubmitSplit = vi.fn();

    render(
      <Harness
        initialItems={[filled('item-1', 'Item')]}
        setSplitMode={setSplitMode}
        setSplitGoal={setSplitGoal}
        onApplySplitTemplate={onApplySplitTemplate}
        onAddSplitRow={onAddSplitRow}
        onSubmitSplit={onSubmitSplit}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /Break a big goal into small policies/,
        expanded: true,
      }),
    );
    fireEvent.change(screen.getByLabelText('Goal'), {
      target: { value: 'Updated goal' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Sleep template' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add sub-policy' }));
    fireEvent.click(
      screen.getByRole('button', { name: 'Add to the tree (1)' }),
    );

    expect(setSplitMode).toHaveBeenCalledWith(false);
    expect(setSplitGoal).toHaveBeenCalledWith('Updated goal');
    expect(onApplySplitTemplate).toHaveBeenCalledWith('sleep');
    expect(onAddSplitRow).toHaveBeenCalledTimes(1);
    expect(onSubmitSplit).toHaveBeenCalledTimes(1);
  });

  it('disables split submission when no rows are available', () => {
    render(<Harness initialItems={[]} canAddToday={false} />);

    expect(
      screen.getByRole('button', { name: /^Add to the tree/ }),
    ).toBeDisabled();
  });

  it('says where the new policies go', () => {
    const { rerender } = render(<Harness initialItems={[]} />);
    expect(screen.getByText(/These go at the top level/)).toBeVisible();

    rerender(<Harness initialItems={[]} parentTitle="Sleep early" />);
    expect(screen.getByText(/These go under “Sleep early”/)).toBeVisible();
  });

  it('in strict mode holds back more than one row until the extras are removed', () => {
    render(
      <Harness
        isStrictMode={true}
        initialItems={[filled('a', 'Bedtime'), filled('b', 'No screens')]}
      />,
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      'Strict mode adds one policy a day',
    );
    expect(
      screen.getByRole('button', { name: 'Add to the tree (2)' }),
    ).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Remove policy 2' }));

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Add to the tree (1)' }),
    ).toBeEnabled();
    expect(screen.getByLabelText('Policy 1 title')).toHaveValue('Bedtime');
  });
});
