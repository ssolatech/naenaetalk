import { useState } from 'react'
import { Navigate, Outlet, useLocation, useOutletContext } from 'react-router-dom'
import { SmsBanner } from '../../components/SmsBanner'
import { loadAccount, loadSettings } from '../../data/account'

// 가입 단계 사이에 넘겨주는 값 (새로고침하면 사라지고 첫 단계부터 다시 시작)
export type SignupDraft = {
  phone: string
  code: string
  verified: boolean
  name: string
}

type SignupContext = {
  draft: SignupDraft
  update: (patch: Partial<SignupDraft>) => void
  /** 가짜 문자 알림 띄우기 */
  showSms: (code: string) => void
}

export function useSignup() {
  return useOutletContext<SignupContext>()
}

// 가입 흐름 공통 틀
// 순서: 전화번호 → 인증번호 → 이름 → 아이디 → 내향 모드
export function SignupLayout() {
  const location = useLocation()
  const [draft, setDraft] = useState<SignupDraft>({ phone: '', code: '', verified: false, name: '' })
  const [sms, setSms] = useState<string | null>(null)

  // 이미 가입을 마쳤으면 친구 탭으로
  const account = loadAccount()
  if (account && loadSettings()) return <Navigate to="/friends" replace />
  // 아이디까지 확정했으면 내향 모드 선택만 남음 (아이디 단계로 되돌아갈 수 없음)
  if (account && location.pathname !== '/signup/mode') return <Navigate to="/signup/mode" replace />

  const context: SignupContext = {
    draft,
    update: (patch) => setDraft((d) => ({ ...d, ...patch })),
    showSms: (code) => {
      setSms(null)
      // 실제 문자처럼 살짝 늦게 도착
      setTimeout(() => setSms(code), 900)
    },
  }

  return (
    <div className="screen">
      {sms && location.pathname === '/signup/verify' && <SmsBanner code={sms} onClose={() => setSms(null)} />}
      <Outlet context={context} />
    </div>
  )
}
