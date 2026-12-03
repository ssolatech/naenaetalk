import { DefaultAvatar } from './DefaultAvatar'

type Props = {
  /** 프로필 사진 경로. 없으면 기본 캐릭터를 보여준다 */
  photo: string | null
  size?: number
}

// 프로필 사진 자리. 사진이 없으면 기본 캐릭터가 대신 들어간다.
export function Avatar({ photo, size = 48 }: Props) {
  if (!photo) return <DefaultAvatar size={size} />
  return (
    <span className="avatar" style={{ width: size, height: size }}>
      <img src={photo} alt="" draggable={false} />
    </span>
  )
}
