import type { Friend } from '../types/steam';
import { PERSONA_STATE_LABEL, PERSONA_STATE_CSS } from '../types/steam';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import './FriendCard.css';

interface FriendCardProps {
  friend: Friend;
  variant?: 'add' | 'remove';
}

export default function FriendCard({ friend, variant = 'add' }: FriendCardProps) {
  const { addToList, removeFromList, isInList } = useApp();
  const inList = isInList(friend.steamId);
  const statusClass = PERSONA_STATE_CSS[friend.personaState];

  return (
    <div className={`friend-card ${variant === 'remove' ? 'friend-card--remove' : ''}`}>
      <div className="friend-card-avatar">
        <Avatar name={friend.personaName} size={40} />
        <span className={`friend-card-status friend-card-status--${statusClass}`} title={PERSONA_STATE_LABEL[friend.personaState]} />
      </div>
      <div className="friend-card-info">
        <span className="friend-card-name">{friend.personaName}</span>
        {friend.gameExtraInfo ? (
          <span className="friend-card-game">Playing {friend.gameExtraInfo}</span>
        ) : (
          <span className="friend-card-state friend-card-state--{statusClass}">
            {PERSONA_STATE_LABEL[friend.personaState]}
          </span>
        )}
      </div>
      {variant === 'add' ? (
        <button
          className={`friend-card-btn ${inList ? 'friend-card-btn--added' : ''}`}
          onClick={() => inList ? removeFromList(friend.steamId) : addToList(friend)}
          type="button"
        >
          {inList ? 'Remove' : '+ Add'}
        </button>
      ) : (
        <button
          className="friend-card-btn friend-card-btn--danger"
          onClick={() => removeFromList(friend.steamId)}
          type="button"
        >
          Remove
        </button>
      )}
    </div>
  );
}
