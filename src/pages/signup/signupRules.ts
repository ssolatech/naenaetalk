// =============================================================
// 가입 입력 규칙 (PRD 4.1 + 확정 사항)
// =============================================================
import { friends } from '../../data/mockData'

/** 숫자만 남긴 휴대폰 번호가 올바른지: 01로 시작하는 10~11자리 */
export function isValidPhone(digits: string): boolean {
  return /^01\d{8,9}$/.test(digits)
}

/** 010-1234-5678 형태로 보기 좋게 */
export function formatPhone(digits: string): string {
  const d = digits.slice(0, 11)
  if (d.length < 4) return d
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`
  const mid = d.length === 11 ? 7 : 6
  return `${d.slice(0, 3)}-${d.slice(3, mid)}-${d.slice(mid)}`
}

/** 가짜 인증번호: 무작위 6자리 */
export function makeVerificationCode(): string {
  return String(Math.floor(Math.random() * 1_000_000)).padStart(6, '0')
}

/** 이름: 필수, 최대 20자 */
export const NAME_MAX = 20

/** 아이디: 영문 소문자·숫자·밑줄(_), 4~20자, 중복 불가 */
export const USER_ID_MIN = 4
export const USER_ID_MAX = 20

/** 아이디 검사 결과. ok 가 true 면 사용 가능 */
export function checkUserId(value: string): { ok: boolean; message: string } {
  if (value === '') return { ok: false, message: '' }
  if (!/^[a-z0-9_]+$/.test(value)) return { ok: false, message: '영문 소문자, 숫자, 밑줄(_)만 쓸 수 있어요' }
  if (value.length < USER_ID_MIN || value.length > USER_ID_MAX)
    return { ok: false, message: `${USER_ID_MIN}~${USER_ID_MAX}자로 만들어 주세요` }
  if (friends.some((f) => f.userId === value)) return { ok: false, message: '이미 사용 중인 아이디예요' }
  return { ok: true, message: '사용할 수 있는 아이디예요' }
}
