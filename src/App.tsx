import { HashRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { TabLayout } from './layouts/TabLayout'
import { FriendsPage } from './pages/FriendsPage'
import { ChatsPage } from './pages/ChatsPage'
import { SettingsPage } from './pages/SettingsPage'
import { FriendDetailPage } from './pages/FriendDetailPage'
import { ChatRoomPage } from './pages/ChatRoomPage'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { MyProfilePage } from './pages/MyProfilePage'
import { SignupLayout } from './pages/signup/SignupLayout'
import { PhoneStep } from './pages/signup/PhoneStep'
import { VerifyStep } from './pages/signup/VerifyStep'
import { NameStep } from './pages/signup/NameStep'
import { IdStep } from './pages/signup/IdStep'
import { ModeStep } from './pages/signup/ModeStep'
import { loadAccount, loadSettings } from './data/account'

// 가입을 마치지 않았으면 가입 화면으로 보낸다
function RequireSignup() {
  if (!loadAccount()) return <Navigate to="/signup/phone" replace />
  if (!loadSettings()) return <Navigate to="/signup/mode" replace />
  return <Outlet />
}

// 화면 주소 정리
//  /signup/phone → verify → name → id → mode   가입 (전화번호 → 인증 → 이름 → 아이디 → 내향 모드)
//  /friends   친구 탭    /friends/:friendId   친구 프로필
//  /chats     채팅 탭    /chats/:roomId       채팅방 (빈 화면)
//                        /chats/new/:personId 새 1:1 대화 (빈 화면)
//  /settings  설정 탭    /settings/:menuKey   준비 중 화면
//  /me        내 프로필
export function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/signup" element={<SignupLayout />}>
            <Route path="phone" element={<PhoneStep />} />
            <Route path="verify" element={<VerifyStep />} />
            <Route path="name" element={<NameStep />} />
            <Route path="id" element={<IdStep />} />
            <Route path="mode" element={<ModeStep />} />
            <Route index element={<Navigate to="phone" replace />} />
          </Route>
          <Route element={<RequireSignup />}>
            <Route element={<TabLayout />}>
              <Route path="/friends" element={<FriendsPage />} />
              <Route path="/chats" element={<ChatsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
            <Route path="/me" element={<MyProfilePage />} />
            <Route path="/friends/:friendId" element={<FriendDetailPage />} />
            <Route path="/chats/:roomId" element={<ChatRoomPage />} />
            <Route path="/chats/new/:personId" element={<ChatRoomPage />} />
            <Route path="/settings/:menuKey" element={<ComingSoonPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/friends" replace />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
