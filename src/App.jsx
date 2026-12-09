import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Category from './pages/Category.jsx'
import Numbers from './pages/Numbers.jsx'
import MyHome from './pages/MyHome.jsx'
import Chat from './pages/Chat.jsx'

const tabs = [
  { to: '/', label: 'SOS', icon: '🆘', end: true },
  { to: '/numbers', label: 'Номера', icon: '📞' },
  { to: '/my-home', label: 'Мой дом', icon: '🏠' },
  { to: '/chat', label: 'AI-чат', icon: '💬' }
]

export default function App() {
  return (
    <div className="app">
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sos/:id" element={<Category />} />
          <Route path="/numbers" element={<Numbers />} />
          <Route path="/my-home" element={<MyHome />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <nav className="tabbar">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className="tab">
            <span className="tab-icon" aria-hidden="true">{t.icon}</span>
            <span>{t.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
