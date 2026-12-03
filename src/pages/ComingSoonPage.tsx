import { useParams } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { EmptyState } from '../components/EmptyState'
import { SETTINGS_MENU } from './settingsMenu'

// 설정 메뉴를 눌렀을 때 보이는 '준비 중' 화면
export function ComingSoonPage() {
  const { menuKey } = useParams()
  const menu = SETTINGS_MENU.find((m) => m.key === menuKey)
  return (
    <div className="screen">
      <TopBar title={menu?.label ?? '설정'} backTo="/settings" />
      <main className="page-body">
        <EmptyState message="준비 중이에요" />
      </main>
    </div>
  )
}
