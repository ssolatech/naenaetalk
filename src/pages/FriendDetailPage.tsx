import { useParams } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { findPerson } from '../data/mockData'

// 친구 상세 화면 (1단계: 빈 화면)
export function FriendDetailPage() {
  const { friendId = '' } = useParams()
  const person = findPerson(friendId)
  return (
    <div className="screen">
      <TopBar title={person?.name ?? '알 수 없음'} backTo="/friends" />
      <main className="page-body" />
    </div>
  )
}
