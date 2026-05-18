import './Avatar.css';

const PALETTE = [
  '#1a5276', '#1a7a59', '#633974', '#935116',
  '#1e8bc3', '#196f3d', '#7d3c98', '#9a7d0a',
  '#1f618d', '#117a65', '#6c3483', '#b7950b',
];

function getColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

interface AvatarProps {
  name: string;
  size?: number;
}

export default function Avatar({ name, size = 36 }: AvatarProps) {
  const letter = name.charAt(0).toUpperCase();
  const bg = getColor(name);
  return (
    <div
      className="avatar"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      {letter}
    </div>
  );
}
