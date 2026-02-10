import React from 'react';

interface ConfirmDialogProps {
  isOpen?: boolean;
  open?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  open,
  onConfirm,
  onCancel,
  title,
  message,
  confirmLabel,
  destructive,
}) => {
  if (!(isOpen ?? open)) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Dialog Card */}
      <div className="relative bg-[#1C241D] border border-stone-800 rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl">
        {/* Icon */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600/10 text-red-400">
            <span className="material-symbols-outlined text-xl">warning</span>
          </div>
          <h2 className="text-lg font-bold text-white">{title}</h2>
        </div>

        {/* Message */}
        <p className="text-stone-400 text-sm mb-6 pl-[52px]">{message}</p>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="border border-stone-700 text-stone-300 px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`${destructive !== false ? 'bg-red-600 hover:bg-red-700' : 'bg-primary hover:bg-primary/90'} text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium`}
          >
            {confirmLabel || 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
