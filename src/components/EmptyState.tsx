import { DefaultAvatar } from './DefaultAvatar'

// 아직 만들지 않은 화면에 보여주는 안내
export function EmptyState({ message }: { message: string }) {
  return (
    <div className="empty-state">
      <DefaultAvatar size={88} />
      <p className="empty-state__message">{message}</p>
    </div>
  )
}
