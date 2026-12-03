// =============================================================
// 가짜 데이터 (1단계 화면 확인용)
// - 등장인물은 모두 가상 인물입니다.
// - photo 가 null 이면 프로필을 설정하지 않은 사람 → 기본 캐릭터로 보입니다.
// - 사진 파일은 public/mock-photos 폴더에 있습니다.
// - 이 파일만 고치면 친구 탭·채팅 탭 화면 내용이 바뀝니다.
// =============================================================

export type Person = {
  id: string
  name: string
  /** 프로필 사진 경로. null 이면 기본 캐릭터 */
  photo: string | null
}

export type ChatRoom = {
  id: string
  /** direct = 1:1 채팅, group = 그룹 채팅 */
  type: 'direct' | 'group'
  /** 그룹 채팅방 이름 (1:1은 상대 이름을 자동으로 사용) */
  name?: string
  /** 대화 상대 (나는 제외) */
  memberIds: string[]
  /** 마지막 메시지 미리보기 */
  lastMessage: string
  /** 목록에 보이는 시간 (화면 확인용 고정 문구) */
  time: string
  /** 안 읽은 메시지 수 */
  unread: number
}

/** 나 */
export const me: Person = {
  id: 'me',
  name: '나',
  photo: null,
}

/** 친구 목록 (가나다순) */
export const friends: Person[] = [
  { id: 'f1', name: '강하린', photo: 'mock-photos/sunset.svg' },
  { id: 'f2', name: '문도윤', photo: null },
  { id: 'f3', name: '배서연', photo: 'mock-photos/plant.svg' },
  { id: 'f4', name: '오지호', photo: null },
  { id: 'f5', name: '윤채원', photo: 'mock-photos/coffee.svg' },
  { id: 'f6', name: '임태오', photo: 'mock-photos/mountain.svg' },
  { id: 'f7', name: '조은솔', photo: null },
]

/** 채팅방 목록 (최근 대화 순) */
export const chatRooms: ChatRoom[] = [
  {
    id: 'c1',
    type: 'group',
    name: '주말 산책 모임',
    memberIds: ['f1', 'f3', 'f6'],
    lastMessage: '토요일 10시에 공원 입구에서 봐요!',
    time: '오후 3:42',
    unread: 12,
  },
  {
    id: 'c2',
    type: 'direct',
    memberIds: ['f2'],
    lastMessage: '자료 보내줘서 고마워요 🙂',
    time: '오후 1:15',
    unread: 1,
  },
  {
    id: 'c3',
    type: 'group',
    name: '스터디 3조',
    memberIds: ['f2', 'f4', 'f5', 'f7'],
    lastMessage: '다음 주 발표 순서 정했어요',
    time: '오전 11:08',
    unread: 128,
  },
  {
    id: 'c4',
    type: 'direct',
    memberIds: ['f5'],
    lastMessage: '사진',
    time: '어제',
    unread: 0,
  },
  {
    id: 'c5',
    type: 'direct',
    memberIds: ['f1'],
    lastMessage: '천천히 답장해도 괜찮아요',
    time: '어제',
    unread: 0,
  },
  {
    id: 'c6',
    type: 'group',
    name: '우리 가족',
    memberIds: ['f4', 'f7'],
    lastMessage: '저녁 먹었어?',
    time: '11월 28일',
    unread: 3,
  },
  {
    id: 'c7',
    type: 'direct',
    memberIds: ['f6'],
    lastMessage: '네 그럼 그때 연락드릴게요',
    time: '11월 25일',
    unread: 0,
  },
]

/** 아이디로 사람 찾기 (나 포함) */
export function findPerson(id: string): Person | undefined {
  if (id === me.id) return me
  return friends.find((f) => f.id === id)
}

/** 채팅방 화면에 표시할 이름 */
export function getRoomTitle(room: ChatRoom): string {
  if (room.type === 'group') return room.name ?? '그룹 채팅'
  return findPerson(room.memberIds[0])?.name ?? '알 수 없음'
}
