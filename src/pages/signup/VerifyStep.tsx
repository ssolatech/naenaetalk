import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { SignupStep } from './SignupStep'
import { useSignup } from './SignupLayout'
import { formatPhone } from './signupRules'

// 2. 인증번호 확인
export function VerifyStep() {
  const navigate = useNavigate()
  const { draft, update } = useSignup()
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  // 전화번호 단계를 거치지 않았으면 처음으로
  if (!draft.code) return <Navigate to="/signup/phone" replace />

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (input.length !== 6) return
    if (input !== draft.code) {
      setError('인증번호가 맞지 않아요. 다시 확인해 주세요.')
      return
    }
    update({ verified: true })
    navigate('/signup/name')
  }

  return (
    <SignupStep
      title="인증번호를 입력해 주세요"
      description={`${formatPhone(draft.phone)}(으)로 보낸 6자리 숫자를 입력해 주세요.`}
      backTo="/signup/phone"
      footer={
        <button type="button" className="btn-primary" disabled={input.length !== 6} onClick={() => submit()}>
          확인
        </button>
      }
    >
      <form onSubmit={submit}>
        <label className="field">
          <span className="field__label">인증번호</span>
          <input
            className={error ? 'field__input field__input--error' : 'field__input'}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="6자리 숫자"
            value={input}
            onChange={(e) => {
              setInput(e.target.value.replace(/\D/g, '').slice(0, 6))
              setError('')
            }}
          />
        </label>
        {error && <p className="field__message field__message--error">{error}</p>}
      </form>
    </SignupStep>
  )
}
