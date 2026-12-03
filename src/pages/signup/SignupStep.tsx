import type { ReactNode } from 'react'
import { TopBar } from '../../components/TopBar'

type Props = {
  title: ReactNode
  description?: ReactNode
  /** 뒤로 가기 버튼 (없으면 숨김) */
  backTo?: string
  children?: ReactNode
  /** 화면 아래쪽 버튼 영역 */
  footer: ReactNode
}

// 가입 단계 화면 하나의 공통 모양: 큰 제목 + 설명 + 입력 + 아래 버튼
export function SignupStep({ title, description, backTo, children, footer }: Props) {
  return (
    <div className="screen">
      {backTo ? <TopBar backTo={backTo} /> : <div className="top-bar"><div className="top-bar__inner" /></div>}
      <main className="page-body signup-body">
        <h1 className="signup-title">{title}</h1>
        {description && <p className="signup-desc">{description}</p>}
        {children}
      </main>
      <div className="signup-footer">{footer}</div>
    </div>
  )
}
