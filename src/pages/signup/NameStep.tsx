import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { SignupStep } from './SignupStep'
import { useSignup } from './SignupLayout'
import { NAME_MAX } from './signupRules'

// 3. 이름 입력 (필수, 최대 20자)
export function NameStep() {
  const navigate = useNavigate()
  const { draft, update } = useSignup()
  const [name, setName] = useState(draft.name)
  const trimmed = name.trim()

  if (!draft.verified) return <Navigate to="/signup/phone" replace />

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (!trimmed) return
    update({ name: trimmed })
    navigate('/signup/id')
  }

  return (
    <SignupStep
      title="이름을 알려주세요"
      description="친구에게 보이는 이름이에요."
      backTo="/signup/verify"
      footer={
        <button type="button" className="btn-primary" disabled={!trimmed} onClick={() => submit()}>
          다음
        </button>
      }
    >
      <form onSubmit={submit}>
        <label className="field">
          <span className="field__label">이름</span>
          <input
            className="field__input"
            type="text"
            autoComplete="name"
            maxLength={NAME_MAX}
            placeholder="이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <p className="field__message field__message--count">
          {name.length}/{NAME_MAX}
        </p>
      </form>
    </SignupStep>
  )
}
