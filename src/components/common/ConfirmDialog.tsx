import React from 'react';
import { X } from 'lucide-react';
import BigButton from './BigButton';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'primary' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  message,
  confirmText = '确认',
  cancelText = '取消',
  variant = 'primary',
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-fade-in"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-card p-8 max-w-lg w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
          <button
            onClick={onCancel}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors min-h-touch"
            aria-label="关闭"
          >
            <X size={28} className="text-gray-600" />
          </button>
        </div>

        <p className="text-lg text-gray-700 mb-8 leading-relaxed whitespace-pre-line">{message}</p>

        <div className="flex gap-4">
          <BigButton variant="secondary" fullWidth onClick={onCancel}>
            {cancelText}
          </BigButton>
          <BigButton
            variant={variant === 'danger' ? 'danger' : 'primary'}
            fullWidth
            onClick={onConfirm}
          >
            {confirmText}
          </BigButton>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
