import characterUrl from '../assets/character.svg'

// 기본 프로필 캐릭터.
// 캐릭터를 바꾸려면 src/assets/character.svg 파일만 교체하면 된다.
export function DefaultAvatar({ size }: { size: number }) {
  return (
    <span className="avatar avatar--default" style={{ width: size, height: size }}>
      <img src={characterUrl} alt="" draggable={false} />
    </span>
  )
}
