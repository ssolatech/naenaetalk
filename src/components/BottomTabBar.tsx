import { NavLink } from 'react-router-dom'

const TABS = [
  {
    to: '/friends',
    label: '친구',
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.8" />
        <path d="M4.5 20c.8-3.8 3.8-5.8 7.5-5.8s6.7 2 7.5 5.8" />
      </>
    ),
  },
  {
    to: '/chats',
    label: '채팅',
    icon: <path d="M12 4.5c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.9 0-1.8-.1-2.6-.3L5.5 19.5l1-3.4C4.7 14.9 3.5 13.2 3.5 11.3 3.5 7.5 7.3 4.5 12 4.5z" />,
  },
  {
    to: '/settings',
    label: '설정',
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M6 18l1.6-1.6M16.4 7.6L18 6" />
      </>
    ),
  },
]

// 하단 탭 3개: 친구 / 채팅 / 설정. 폰 하단 제스처 영역만큼 위로 올려서 표시한다.
export function BottomTabBar() {
  return (
    <nav className="tab-bar" aria-label="메인 메뉴">
      {TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} replace className="tab-bar__item">
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              {tab.icon}
            </g>
          </svg>
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
