import { useParams } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { chatRooms, getRoomTitle } from '../data/mockData'

// 채팅방 화면 (1단계: 빈 화면)
export function ChatRoomPage() {
  const { roomId } = useParams()
  const room = chatRooms.find((r) => r.id === roomId)
  return (
    <div className="screen">
      <TopBar title={room ? getRoomTitle(room) : '알 수 없음'} backTo="/chats" />
      <main className="page-body" />
    </div>
  )
}
