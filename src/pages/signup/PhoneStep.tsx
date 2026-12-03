import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { DefaultAvatar } from '../../components/DefaultAvatar'
import { APP_CONFIG } from '../../config/app'
import { SignupStep } from './SignupStep'
import { useSignup } from './SignupLayout'
import { formatPhone, isValidPhone, makeVerificationCode } from './signupRules'

// 1. 전화번호 입력
export function PhoneStep() {
  const navigate = useNavigate()
  const { draft, update, showSms } = useSignup()
  const [digits, setDigits] = useState(draft.phone)
  const valid = isValidPhone(digits)

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (!valid) return
    const code = makeVerificationCode()
    update({ phone: digits, code, verified: false })
    showSms(code)
    navigate('/signup/verify')
  }

  return (
    <SignupStep
      title={
        <>
          <DefaultAvatar size={72} />
          <span className="signup-title__text">{APP_CONFIG.name}에 오신 걸 환영해요</span>
        </>
      }
      description="전화번호를 입력하면 인증번호를 문자로 보내드려요."
      footer={
        <button type="button" className="btn-primary" disabled={!valid} onClick={() => submit()}>
          인증번호 받기
        </button>
      }
    >
      <form onSubmit={submit}>
        <label className="field">
          <span className="field__label">전화번호</span>
          <input
            className="field__input"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="010-0000-0000"
            value={formatPhone(digits)}
            onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').slice(0, 11))}
          />
        </label>
      </form>
    </SignupStep>
  )
}
