import { Avatar } from './Avatar'
import type { Person } from '../data/mockData'

// 그룹 채팅방 프로필: 참여자 프로필을 최대 4개까지 작게 모아 보여준다.
export function GroupAvatar({ members, size = 48 }: { members: Person[]; size?: number }) {
  const shown = members.slice(0, 4)
  const small = shown.length === 1 ? size : Math.floor(size / 2) - 1
  return (
    <span className={`group-avatar group-avatar--${shown.length}`} style={{ width: size, height: size }}>
      {shown.map((m) => (
        <Avatar key={m.id} photo={m.photo} size={small} />
      ))}
    </span>
  )
}
