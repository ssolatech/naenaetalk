import type { ReactNode } from 'react'
import { TopBar } from './TopBar'
import { Avatar } from './Avatar'

type Props = {
  name: string
  photo: string | null
  /** 배경 이미지 경로. null 이면 기본 배경 */
  background: string | null
  /** 뒤로 가기: 이전 화면이 없을 때 이동할 곳 */
  backTo: string
  /** 화면 아래쪽 버튼들 */
  actions: ReactNode
}

// 프로필 화면 공통 틀 (내 프로필, 친구 프로필)
// 배경 + 프로필 사진 + 이름, 그 아래에 버튼 줄
export function ProfileView({ name, photo, background, backTo, actions }: Props) {
  return (
    <div className="screen profile-screen">
      <div
        className="profile-screen__bg"
        style={background ? { backgroundImage: `url(${background})` } : undefined}
      />
      <TopBar backTo={backTo} overlay />
      <main className="profile-screen__body">
        <Avatar photo={photo} size={104} />
        <p className="profile-screen__name">{name}</p>
      </main>
      <div className="profile-actions">{actions}</div>
    </div>
  )
}

type ActionProps = {
  icon: 'chat' | 'phone'
  label: string
  onClick?: () => void
}

const ICONS = {
  chat: <path d="M12 4.5c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.9 0-1.8-.1-2.6-.3L5.5 19.5l1-3.4C4.7 14.9 3.5 13.2 3.5 11.3 3.5 7.5 7.3 4.5 12 4.5z" />,
  phone: (
    <path d="M6.6 3.8l2.3-.4 1.6 3.9-1.8 1.3a10.5 10.5 0 0 0 6.7 6.7l1.3-1.8 3.9 1.6-.4 2.3c-.2 1.1-1.2 1.9-2.3 1.8C10.6 18.6 5.4 13.4 4.8 6.1c-.1-1.1.7-2.1 1.8-2.3z" />
  ),
}

// 프로필 화면 아래 버튼 하나 (아이콘 + 글자)
export function ProfileAction({ icon, label, onClick }: ActionProps) {
  return (
    <button type="button" className="profile-action" onClick={onClick}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {ICONS[icon]}
        </g>
      </svg>
      <span>{label}</span>
    </button>
  )
}
