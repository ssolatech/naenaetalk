import { Outlet } from 'react-router-dom'
import { BottomTabBar } from '../components/BottomTabBar'

// 친구 / 채팅 / 설정 탭 화면 공통 틀: 위에는 각 탭 화면, 아래에는 탭 바
export function TabLayout() {
  return (
    <div className="screen">
      <Outlet />
      <BottomTabBar />
    </div>
  )
}
