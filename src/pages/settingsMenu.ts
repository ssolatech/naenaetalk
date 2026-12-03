// 설정 탭 메뉴 목록 (1단계에서는 모두 '준비 중' 화면으로 이동)
export const SETTINGS_MENU = [
  { key: 'introvert-mode', label: '내향 모드' },
  { key: 'profile-visibility', label: '프로필 공개 설정' },
  { key: 'read-receipt', label: '읽음 표시' },
  { key: 'notifications', label: '알림' },
  { key: 'do-not-disturb', label: '방해금지 시간' },
  { key: 'chat-category', label: '채팅 카테고리' },
  { key: 'friend-manage', label: '친구 관리(삭제·차단)' },
] as const
