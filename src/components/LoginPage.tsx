import { useApp } from '../context/AppContext';
import './LoginPage.css';

export default function LoginPage() {
  const { login } = useApp();

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <svg viewBox="0 0 32 32" width="48" height="48" fill="none">
            <circle cx="16" cy="16" r="15" stroke="#1a9fff" strokeWidth="2" />
            <path d="M8 20l5-8 3 5 3-3 5 6" stroke="#66c0f4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1>manome</h1>
        </div>
        <p className="login-subtitle">Manage your Steam friends list</p>

        <div className="login-divider" />

        <p className="login-description">
          Sign in with your Steam account to view and manage your friends.
        </p>

        <button className="steam-btn" onClick={login} type="button">
          <SteamIcon />
          Sign in through Steam
        </button>

        <p className="login-note">
          Note: Using mock data — no real Steam connection required yet.
        </p>
      </div>
    </div>
  );
}

function SteamIcon() {
  return (
    <svg viewBox="0 0 233 233" width="22" height="22" fill="currentColor">
      <path d="M116.5 0C52.2 0 0 52.2 0 116.5c0 54.8 37.8 100.8 88.9 113.3l33.6-82.6c-2.5.3-5 .5-7.5.5-28.9 0-52.3-23.4-52.3-52.3S86.1 43.1 115 43.1c28.9 0 52.3 23.4 52.3 52.3 0 26.4-19.5 48.2-45 51.7l-31.1 76.4c.8.1 1.6.2 2.4.3 3.6.4 7.3.6 11 .6 64.3 0 116.5-52.2 116.5-116.5C233 52.2 180.8 0 116.5 0z" />
      <circle cx="115" cy="95.4" r="38.1" />
    </svg>
  );
}
