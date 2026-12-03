import characterUrl from '../assets/character.svg'
import { APP_CONFIG } from '../config/app'

// 문자가 온 것처럼 화면 위에 뜨는 가짜 알림 (실제 문자는 보내지 않음)
export function SmsBanner({ code, onClose }: { code: string; onClose: () => void }) {
  return (
    <div className="sms-banner" role="status">
      <img className="sms-banner__icon" src={characterUrl} alt="" />
      <div className="sms-banner__text">
        <p className="sms-banner__from">문자 메시지 · 지금</p>
        <p>
          [{APP_CONFIG.name}] 인증번호 <strong>{code}</strong>
        </p>
      </div>
      <button type="button" className="sms-banner__close" onClick={onClose} aria-label="알림 닫기">
        ×
      </button>
    </div>
  )
}
