import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { saveAccount } from '../../data/account'
import { SignupStep } from './SignupStep'
import { useSignup } from './SignupLayout'
import { checkUserId, USER_ID_MAX } from './signupRules'

// 4. 아이디 만들기 — 확정하면 저장되고 이후 바꿀 수 없다
export function IdStep() {
  const navigate = useNavigate()
  const { draft } = useSignup()
  const [userId, setUserId] = useState('')
  const [confirming, setConfirming] = useState(false)
  const check = checkUserId(userId)

  if (!draft.verified || !draft.name) return <Navigate to="/signup/phone" replace />

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (check.ok) setConfirming(true)
  }

  const confirm = () => {
    saveAccount({ phone: draft.phone, name: draft.name, userId, signedUpAt: new Date().toISOString() })
    navigate('/signup/mode', { replace: true })
  }

  return (
    <SignupStep
      title="아이디를 만들어 주세요"
      description="친구가 나를 찾을 때 쓰는 아이디예요. 한 번 정하면 바꿀 수 없어요."
      backTo="/signup/name"
      footer={
        <button type="button" className="btn-primary" disabled={!check.ok} onClick={() => submit()}>
          다음
        </button>
      }
    >
      <form onSubmit={submit}>
        <label className="field">
          <span className="field__label">아이디</span>
          <input
            className={check.message && !check.ok ? 'field__input field__input--error' : 'field__input'}
            type="text"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            maxLength={USER_ID_MAX}
            placeholder="영문 소문자, 숫자, 밑줄(_) 4~20자"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </label>
        {check.message && (
          <p className={check.ok ? 'field__message field__message--ok' : 'field__message field__message--error'}>
            {check.message}
          </p>
        )}
      </form>

      {confirming && (
        <ConfirmDialog confirmLabel="확정" onConfirm={confirm} onCancel={() => setConfirming(false)}>
          <p className="dialog__highlight">{userId}</p>
          <p>이 아이디는 나중에 바꿀 수 없어요. 확정할까요?</p>
        </ConfirmDialog>
      )}
    </SignupStep>
  )
}
