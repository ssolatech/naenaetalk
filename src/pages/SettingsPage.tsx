import { Link } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { SETTINGS_MENU } from './settingsMenu'

export function SettingsPage() {
  return (
    <div className="screen">
      <TopBar title="설정" />
      <main className="page-body">
        <ul className="list">
          {SETTINGS_MENU.map((item) => (
            <li key={item.key}>
              <Link to={`/settings/${item.key}`} className="list-row list-row--menu">
                <span className="list-row__title">{item.label}</span>
                <svg className="list-row__chevron" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
