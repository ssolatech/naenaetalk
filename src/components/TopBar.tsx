import { useLocation, useNavigate } from 'react-router-dom'

type Props = {
  title?: string
  /** 뒤로 가기 버튼을 보여줄 때, 이전 화면이 없으면 이동할 곳 */
  backTo?: string
  /** 배경 위에 겹쳐 띄우는 투명한 제목 줄 */
  overlay?: boolean
}

// 화면 상단 제목 줄. 폰 상단 노치 영역만큼 아래로 내려서 표시한다.
export function TopBar({ title, backTo, overlay }: Props) {
  const navigate = useNavigate()
  const location = useLocation()

  const goBack = () => {
    // 주소로 바로 들어와 이전 화면이 없으면 상위 화면으로 보낸다
    if (location.key !== 'default') navigate(-1)
    else if (backTo) navigate(backTo, { replace: true })
  }

  return (
    <header className={overlay ? 'top-bar top-bar--overlay' : 'top-bar'}>
      <div className="top-bar__inner">
        {backTo && (
          <button type="button" className="top-bar__back" onClick={goBack} aria-label="뒤로 가기">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
        {title && <h1 className={backTo ? 'top-bar__title top-bar__title--sub' : 'top-bar__title'}>{title}</h1>}
      </div>
    </header>
  )
}
