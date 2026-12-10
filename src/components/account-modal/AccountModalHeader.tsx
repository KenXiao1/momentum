import { X } from 'lucide-react';

interface AccountModalHeaderProps {
  title: string;
  closeLabel: string;
  onClose: () => void;
}

export function AccountModalHeader({
  title,
  closeLabel,
  onClose,
}: AccountModalHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-line p-6">
      <h2 id="account-modal-title" className="text-2xl font-bold text-ink">
        {title}
      </h2>
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="focus-ring rounded-sm text-gray-400 transition-colors hover:text-body"
      >
        <X size={24} />
      </button>
    </div>
  );
}
