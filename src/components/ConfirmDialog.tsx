import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  confirmLabel: string
  cancelLabel?: string
  onConfirm: () => void
  onCancel: () => void
}

// 확인 창: 화면을 어둡게 덮고 [취소] [확인] 버튼을 보여준다
export function ConfirmDialog({ children, confirmLabel, cancelLabel = '취소', onConfirm, onCancel }: Props) {
  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div className="dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="dialog__body">{children}</div>
        <div className="dialog__actions">
          <button type="button" className="dialog__btn" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className="dialog__btn dialog__btn--primary" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
