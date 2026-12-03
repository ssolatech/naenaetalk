import { chatRooms } from '../data/mockData'

// 어떤 사람과의 1:1 대화방 주소.
// 이미 대화방이 있으면 그 방으로, 없으면 새 대화방(빈 화면)으로 간다.
export function chatPathWith(personId: string): string {
  const room = chatRooms.find((r) => r.type === 'direct' && r.memberIds[0] === personId)
  return room ? `/chats/${room.id}` : `/chats/new/${personId}`
}
