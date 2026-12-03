import { useNavigate, useParams } from 'react-router-dom'
import { ProfileAction, ProfileView } from '../components/ProfileView'
import { findPerson } from '../data/mockData'
import { chatPathWith } from './chatPath'

// 친구 프로필 화면: 배경 + 프로필 + [1:1 대화하기] [전화걸기]
// 전화걸기는 이번 프로토타입에서 제외된 기능이라 버튼만 있고 눌러도 동작하지 않는다.
export function FriendDetailPage() {
  const navigate = useNavigate()
  const { friendId = '' } = useParams()
  const person = findPerson(friendId)
  return (
    <ProfileView
      name={person?.name ?? '알 수 없음'}
      photo={person?.photo ?? null}
      background={null}
      backTo="/friends"
      actions={
        <>
          <ProfileAction icon="chat" label="1:1 대화하기" onClick={() => navigate(chatPathWith(friendId))} />
          <ProfileAction icon="phone" label="전화걸기" />
        </>
      }
    />
  )
}
