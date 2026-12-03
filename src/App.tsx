import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { TabLayout } from './layouts/TabLayout'
import { FriendsPage } from './pages/FriendsPage'
import { ChatsPage } from './pages/ChatsPage'
import { SettingsPage } from './pages/SettingsPage'
import { FriendDetailPage } from './pages/FriendDetailPage'
import { ChatRoomPage } from './pages/ChatRoomPage'
import { ComingSoonPage } from './pages/ComingSoonPage'

// 화면 주소 정리
//  /friends   친구 탭    /friends/:friendId   친구 상세 (빈 화면)
//  /chats     채팅 탭    /chats/:roomId       채팅방 (빈 화면)
//  /settings  설정 탭    /settings/:menuKey   준비 중 화면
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
          <Route path="/friends/:friendId" element={<FriendDetailPage />} />
          <Route path="/chats/:roomId" element={<ChatRoomPage />} />
          <Route path="/settings/:menuKey" element={<ComingSoonPage />} />
          <Route path="*" element={<Navigate to="/friends" replace />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
