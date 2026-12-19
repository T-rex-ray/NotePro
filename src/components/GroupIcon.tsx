import { Briefcase, Folder, Home, Layers, Sparkles } from 'lucide-react';
import { findGroupMeta, type GroupMeta, type NoteGroup } from '../lib/groups';

interface GroupIconProps {
  group?: NoteGroup;
  groups?: GroupMeta[];
  size?: number;
  className?: string;
}

export default function GroupIcon({
  group,
  groups,
  size = 13,
  className = '',
}: GroupIconProps) {
  const meta = findGroupMeta(group, groups);

  if (meta.image) {
    return (
      <img
        src={meta.image}
        alt={meta.label}
        style={{ width: size + 3, height: size + 3 }}
        className={`shrink-0 rounded-md object-cover ${className}`}
      />
    );
  }

  if (meta.id === 'home') {
    return <Home size={size} strokeWidth={2.1} className={className} />;
  }
  if (meta.id === 'work') {
    return <Briefcase size={size} strokeWidth={2.1} className={className} />;
  }
  if (meta.id === 'hobby') {
    return <Sparkles size={size} strokeWidth={2.1} className={className} />;
  }
  if (meta.id === 'other') {
    return <Layers size={size} strokeWidth={2.1} className={className} />;
  }

  return <Folder size={size} strokeWidth={2.1} className={className} />;
}
