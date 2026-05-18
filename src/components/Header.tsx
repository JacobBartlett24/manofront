import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import './Header.css';

export default function Header() {
  const { currentUser, myList, logout } = useApp();
  if (!currentUser) return null;

  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-logo">manome</span>
      </div>
      <div className="header-user">
        <Avatar name={currentUser.personaName} size={28} />
        <span className="header-username">{currentUser.personaName}</span>
        {myList.length > 0 && (
          <span className="header-list-badge">{myList.length} in list</span>
        )}
        <button className="header-logout" onClick={logout} type="button">
          Sign out
        </button>
      </div>
    </header>
  );
}
