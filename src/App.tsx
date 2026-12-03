import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { TabLayout } from './layouts/TabLayout'
import { FriendsPage } from './pages/FriendsPage'
import { ChatsPage } from './pages/ChatsPage'
import { SettingsPage } from './pages/SettingsPage'
import { FriendDetailPage } from './pages/FriendDetailPage'
import { ChatRoomPage } from './pages/ChatRoomPage'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { MyProfilePage } from './pages/MyProfilePage'

// 화면 주소 정리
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
          <Route path="*" element={<Navigate to="/friends" replace />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
