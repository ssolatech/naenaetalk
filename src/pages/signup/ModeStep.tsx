import { Navigate, useNavigate } from 'react-router-dom'
import { loadAccount, saveSettings } from '../../data/account'
import { SignupStep } from './SignupStep'

// 5. 내향 모드 선택 — 켜거나 건너뛸 수 있고, 나중에 설정에서 바꿀 수 있다 (PRD 4.1, 4.8)
export function ModeStep() {
  const navigate = useNavigate()
  if (!loadAccount()) return <Navigate to="/signup/phone" replace />

  const finish = (introvertMode: boolean) => {
    // 내향 모드를 켜면 읽음 표시 끄기도 자동으로 켜진다 (PRD 4.6)
    saveSettings({ introvertMode, readReceiptOff: introvertMode })
    navigate('/friends', { replace: true })
  }

  return (
    <SignupStep
      title="내향 모드를 켤까요?"
      description="연락은 최소한으로, 알림은 내가 정한 만큼만 받을 수 있어요."
      footer={
        <>
          <button type="button" className="btn-primary" onClick={() => finish(true)}>
            내향 모드 켜기
          </button>
          <button type="button" className="btn-text" onClick={() => finish(false)}>
            건너뛰기
          </button>
        </>
      }
    >
      <ul className="mode-list">
        <li>그룹 채팅 알림이 기본으로 꺼져요</li>
        <li>그룹 알림을 정한 시간마다 모아서 받아요</li>
        <li>나를 언급(@멘션)한 메시지는 바로 알려드려요</li>
        <li>읽음 표시가 꺼져요</li>
      </ul>
      <p className="mode-note">
        다른 사람은 내가 내향 모드인지 알 수 없어요.
        <br />
        설정에서 언제든 바꿀 수 있어요.
      </p>
    </SignupStep>
  )
}
