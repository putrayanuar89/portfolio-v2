'use client';

import { useEffect, type ReactNode } from 'react';
import { useI18n } from '@/components/LocaleProvider';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  barLabel: string;
  barClassName?: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  barLabel,
  barClassName,
  title,
  description,
  children
}: ModalProps) {
  const { m } = useI18n();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-window" role="dialog" aria-modal="true">
        <div className={`modal-titlebar${barClassName ? ` ${barClassName}` : ''}`}>
          <div className="os-dots" aria-hidden="true">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <span className="modal-bar-label">{barLabel}</span>
          <button
            type="button"
            className="modal-close"
            aria-label={m.modal.close}
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <div className="modal-content">
          <h3>{title}</h3>
          <p className="modal-desc">{description}</p>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
