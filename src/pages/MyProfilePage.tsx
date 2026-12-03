import { useNavigate } from 'react-router-dom'
import { ProfileAction, ProfileView } from '../components/ProfileView'
import { getMe } from '../data/mockData'
import { chatPathWith } from './chatPath'

// 내 프로필 화면: 배경 + 프로필 + [나와 대화하기]
export function MyProfilePage() {
  const me = getMe()
  const navigate = useNavigate()
  return (
    <ProfileView
      name={me.name}
      photo={me.photo}
      background={me.background}
      backTo="/friends"
      actions={<ProfileAction icon="chat" label="나와 대화하기" onClick={() => navigate(chatPathWith(me.id))} />}
    />
  )
}
