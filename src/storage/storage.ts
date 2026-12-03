// =============================================================
// 브라우저 저장소(localStorage) 도우미
// 1단계에서는 구조만 준비해 두고, 실제 저장은 2단계(가입)부터 사용합니다.
//
// - 모든 키 앞에 STORAGE_PREFIX 를 붙여 다른 사이트 데이터와 섞이지 않게 합니다.
// - 저장 형식이 바뀌면 STORAGE_VERSION 을 올리고, 이전 데이터는 초기화합니다.
// =============================================================

const STORAGE_PREFIX = 'introvert-messenger'
const STORAGE_VERSION = 1
const VERSION_KEY = `${STORAGE_PREFIX}:version`

function fullKey(key: string): string {
  return `${STORAGE_PREFIX}:${key}`
}

/** 저장된 값을 읽는다. 없거나 읽을 수 없으면 fallback 을 돌려준다. */
export function loadData<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(fullKey(key))
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

/** 값을 저장한다. */
export function saveData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(fullKey(key), JSON.stringify(value))
  } catch {
    // 저장 공간이 꽉 찼거나 비공개 모드 등으로 저장할 수 없는 경우 — 프로토타입이므로 무시
  }
}

/** 값을 지운다. */
export function removeData(key: string): void {
  localStorage.removeItem(fullKey(key))
}

/** 이 앱이 저장한 데이터를 모두 지운다 (처음 상태로 되돌리기). */
export function clearAllData(): void {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(`${STORAGE_PREFIX}:`))
    .forEach((k) => localStorage.removeItem(k))
}

/** 앱 시작 시 한 번 호출: 저장 형식 버전이 다르면 데이터를 초기화한다. */
export function initStorage(): void {
  try {
    const saved = Number(localStorage.getItem(VERSION_KEY))
    if (saved !== STORAGE_VERSION) {
      clearAllData()
      localStorage.setItem(VERSION_KEY, String(STORAGE_VERSION))
    }
  } catch {
    // localStorage 를 쓸 수 없는 환경 — 무시
  }
}
