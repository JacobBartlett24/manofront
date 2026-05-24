import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import FriendCard from './FriendCard';
import Header from './Header';
import './Dashboard.css';

type FilterMode = 'all' | 'online' | 'playing';

export default function Dashboard() {
  const { friends, myList, createServer } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');

  const filtered = useMemo(() => {
    return friends.filter(f => {
      const matchesQuery = f.personaName.toLowerCase().includes(query.toLowerCase());
      if (!matchesQuery) return false;
      if (filter === 'online') return f.personaState !== 0;
      if (filter === 'playing') return !!f.gameExtraInfo;
      return true;
    });
  }, [friends, query, filter]);

  const onlineCount = friends.filter(f => f.personaState !== 0).length;

  return (
    <div className="dashboard">
      <Header />
      <div className="dashboard-body">
        <div className="panel panel-friends">
          <div className="panel-header">
            <h2>Steam Friends</h2>
            <span className="panel-count">{friends.length} friends · {onlineCount} online</span>
          </div>

          <div className="panel-toolbar">
            <div className="search-wrap">
              <SearchIcon />
              <input
                className="search-input"
                type="search"
                placeholder="Search friends..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label="Search friends"
              />
            </div>
            <div className="filter-tabs">
              {(['all', 'online', 'playing'] as FilterMode[]).map(mode => (
                <button
                  key={mode}
                  className={`filter-tab ${filter === mode ? 'filter-tab--active' : ''}`}
                  onClick={() => setFilter(mode)}
                  type="button"
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-list">
            {filtered.length === 0 ? (
              <p className="panel-empty">No friends match your search.</p>
            ) : (
              filtered.map(friend => (
                <FriendCard key={friend.steamId} friend={friend} variant="add" />
              ))
            )}
          </div>
        </div>

        <div className="panel panel-list-panel">
          <div className="panel-header">
            <h2>My List</h2>
            <span className="panel-count">{myList.length} {myList.length === 1 ? 'person' : 'people'}</span>
          </div>

          <div className="panel-list">
            {myList.length === 0 ? (
              <div className="panel-empty-list">
                <EmptyListIcon />
                <p>Your list is empty.</p>
                <p>Add friends from the left panel.</p>
              </div>
            ) : (
              myList.map(friend => (
                <FriendCard key={friend.steamId} friend={friend} variant="remove" />
              ))
            )}
          </div>

          {myList.length > 0 && (
            <div className="panel-footer">
              <button className="submit-btn" type="button" onClick={createServer}>
                Create Server with List
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg className="search-icon" viewBox="0 0 20 20" width="14" height="14" fill="currentColor">
      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
  );
}

function EmptyListIcon() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" opacity="0.4">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
      <path d="M16 24h16M24 16v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
