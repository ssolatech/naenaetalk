import { useParams } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { chatRooms, findPerson, getRoomTitle } from '../data/mockData'

// 채팅방 화면 (1단계: 빈 화면)
//  /chats/:roomId           기존 채팅방
//  /chats/new/:personId     아직 대화한 적 없는 사람과의 새 1:1 대화 (나 포함)
export function ChatRoomPage() {
  const { roomId, personId } = useParams()
  const room = chatRooms.find((r) => r.id === roomId)
  const person = personId ? findPerson(personId) : undefined
  const title = room ? getRoomTitle(room) : (person?.name ?? '알 수 없음')
  return (
    <div className="screen">
      <TopBar title={title} backTo="/chats" />
      <main className="page-body" />
    </div>
  )
}
