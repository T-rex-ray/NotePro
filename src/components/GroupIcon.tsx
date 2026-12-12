import { Briefcase, Home, Layers, Sparkles } from 'lucide-react';
import { resolveGroup, type NoteGroup } from '../lib/groups';
interface GroupIconProps {
  group?: NoteGroup;
  size?: number;
  className?: string;
}
export default function GroupIcon({
  group,
  size = 13,
  className,
}: GroupIconProps) {
  const id = resolveGroup(group);
  if (id === 'home') {
    return <Home size={size} strokeWidth={2.1} className={className} />;
  }
  if (id === 'work') {
    return <Briefcase size={size} strokeWidth={2.1} className={className} />;
  }
  if (id === 'hobby') {
    return <Sparkles size={size} strokeWidth={2.1} className={className} />;
  }
  return <Layers size={size} strokeWidth={2.1} className={className} />;
}
