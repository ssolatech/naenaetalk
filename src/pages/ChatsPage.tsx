import { Link } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { Avatar } from '../components/Avatar'
import { GroupAvatar } from '../components/GroupAvatar'
import { chatRooms, findPerson, getRoomTitle, type Person } from '../data/mockData'
import { formatChatTime } from '../utils/formatTime'

export function ChatsPage() {
  // 최근 대화가 위로 오도록 정렬
  const rooms = [...chatRooms].sort((a, b) => b.lastMessageAt.getTime() - a.lastMessageAt.getTime())
  return (
    <div className="screen">
      <TopBar title="채팅" />
      <main className="page-body">
        <ul className="list">
          {rooms.map((room) => {
            const members = room.memberIds.map(findPerson).filter((p): p is Person => !!p)
            return (
              <li key={room.id}>
                <Link to={`/chats/${room.id}`} className="list-row list-row--chat">
                  {room.type === 'group' ? (
                    <GroupAvatar members={members} size={50} />
                  ) : (
                    <Avatar photo={members[0]?.photo ?? null} size={50} />
                  )}
                  <span className="chat-row__main">
                    <span className="chat-row__top">
                      <span className="list-row__title">{getRoomTitle(room)}</span>
                      {/* 그룹은 나를 포함한 참여 인원 수 */}
                      {room.type === 'group' && <span className="chat-row__count">{members.length + 1}</span>}
                    </span>
                    <span className="chat-row__preview">{room.lastMessage}</span>
                  </span>
                  <span className="chat-row__meta">
                    <span className="chat-row__time">{formatChatTime(room.lastMessageAt)}</span>
                    {room.unread > 0 && <span className="badge">{room.unread > 99 ? '99+' : room.unread}</span>}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}
