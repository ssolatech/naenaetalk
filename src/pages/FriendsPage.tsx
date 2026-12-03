import { Link } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { Avatar } from '../components/Avatar'
import { friends, getMe } from '../data/mockData'

export function FriendsPage() {
  const me = getMe()
  return (
    <div className="screen">
      <TopBar title="친구" />
      <main className="page-body">
        {/* 내 프로필 — 누르면 프로필 화면 */}
        <Link to="/me" className="my-profile">
          <Avatar photo={me.photo} size={60} />
          <span className="my-profile__name">{me.name}</span>
        </Link>

        <h2 className="section-label">친구 {friends.length}</h2>
        <ul className="list">
          {friends.map((f) => (
            <li key={f.id}>
              <Link to={`/friends/${f.id}`} className="list-row">
                <Avatar photo={f.photo} size={46} />
                <span className="list-row__title">{f.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
