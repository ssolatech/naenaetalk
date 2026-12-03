// =============================================================
// 내 계정·설정 (브라우저에 저장)
//  account  : 가입 정보. 아이디를 확정하는 순간 저장된다 (이후 변경 불가)
//  settings : 내향 모드 등 설정. 가입 마지막 단계(내향 모드 선택)에서 처음 저장된다
// 브라우저의 사이트 데이터(캐시)를 지우면 함께 지워지고, 다시 가입 화면부터 시작한다.
// =============================================================
import { loadData, saveData } from '../storage/storage'

export type Account = {
  phone: string
  name: string
  /** 아이디 — 한 번 정하면 바꿀 수 없다 */
  userId: string
  signedUpAt: string
}

export type Settings = {
  /** 내향 모드. 가입 때 건너뛰면 false */
  introvertMode: boolean
  /** 읽음 표시 끄기. 내향 모드를 켜면 자동으로 켜진다 (PRD 4.6) */
  readReceiptOff: boolean
}

export function loadAccount(): Account | null {
  return loadData<Account | null>('account', null)
}

export function saveAccount(account: Account): void {
  saveData('account', account)
}

export function loadSettings(): Settings | null {
  return loadData<Settings | null>('settings', null)
}

export function saveSettings(settings: Settings): void {
  saveData('settings', settings)
}
