// 채팅 목록에 보이는 시간 표시
//  오늘      → 오후 3:42
//  어제      → 어제
//  올해      → 11월 28일
//  그 이전   → 2025. 11. 28.
export function formatChatTime(date: Date, now: Date = new Date()): string {
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const dayDiff = Math.round((startOfDay(now) - startOfDay(date)) / 86_400_000)

  if (dayDiff <= 0) {
    const h = date.getHours()
    const m = String(date.getMinutes()).padStart(2, '0')
    return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${m}`
  }
  if (dayDiff === 1) return '어제'
  if (date.getFullYear() === now.getFullYear()) return `${date.getMonth() + 1}월 ${date.getDate()}일`
  return `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}.`
}
