import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, LayoutGrid } from 'lucide-react';
import {
  getAllGroups,
  loadGroupColumns,
  resolveGroup,
  saveGroupColumns,
  type GroupColumns,
  type GroupMeta,
  type NoteGroup,
} from '../lib/groups';
import { type Note } from '../lib/notes';
import { useGroupGridDrag } from '../lib/useGroupGridDrag';
import GroupTileCard from './GroupTileCard';
interface GroupsGridProps {
  notes: Note[];
  groups?: GroupMeta[];
  searchQuery?: string;
  editMode?: boolean;
  onSelectGroup: (group: NoteGroup) => void;
  onEditGroup?: (group: GroupMeta) => void;
  onDeleteGroup?: (id: string) => void;
  onReorderGroups?: (fromId: string, toId: string) => void;
  onEditModeChange?: (editing: boolean) => void;
}
const NEXT_COLS: Record<GroupColumns, GroupColumns> = { 2: 3, 3: 4, 4: 2 };
const GRID_CLASS: Record<GroupColumns, string> = {
  2: 'grid-cols-2 gap-4 px-2',
  3: 'grid-cols-3 gap-3 px-1',
  4: 'grid-cols-4 gap-2.5 px-0.5',
};
const GLASS_BTN =
  'relative inline-flex shrink-0 items-center gap-1 overflow-hidden rounded-xl border border-teal-400/60 bg-gradient-to-b from-white/75 via-teal-50/40 to-teal-100/50 px-2 py-0.5 text-[11px] ont-semibold text-teal-800 shadow-[0_2px_6px_rgba(13,148,136,0.2),inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(13,148,136,0.16)] transition active:scale-90 dark:border-teal-500/45 dark:from-teal-900/55 dark:to-slate-950/75 dark:text-teal-200 dark:shadow-[0_2px_6px_rgba(0,0,0,0.55)]';
export default function GroupsGrid(p: GroupsGridProps) {
  const allGroups = p.groups ?? getAllGroups();
  const [cols, setCols] = useState<GroupColumns>(() => loadGroupColumns());
  const drag = useGroupGridDrag(p.onReorderGroups);
  const gridRef = useRef<HTMLDivElement>(null);
  const prevPosRef = useRef<Record<string, { left: number; top: number }>>({});
  const justDraggedAtRef = useRef(0);
  useEffect(() => { p.onEditModeChange?.(drag.editMode); }, [drag.editMode]);
  useEffect(() => { if (p.editMode === false && drag.editMode) drag.setEditMode(false); }, [p.editMode]);
  const cycleCols = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = NEXT_COLS[cols];
    setCols(next);
    saveGroupColumns(next);
  };
  const orderKey = `${cols}:${allGroups.map((g) => g.id).join(',')}`;
    useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards =
      grid.querySelectorAll<HTMLElement>(
        '[data-group-id]'
      );
    cards.forEach((el) => {
      el.getAnimations().forEach((a) => {
        a.cancel();
      });
    });
    const nextPos: Record<
      string,
      { left: number; top: number }
    > = {};
    cards.forEach((el) => {
      const id = el.dataset.groupId;
      if (!id) return;
      const pos = {
        left: el.offsetLeft,
        top: el.offsetTop,
      };
      nextPos[id] = pos;
      const prev = prevPosRef.current[id];
      if (prev && id !== drag.draggingId) {
        const dx = prev.left - pos.left;
        const dy = prev.top - pos.top;
        if (
          Math.abs(dx) > 1 ||
          Math.abs(dy) > 1
        ) {
          el.animate(
            [
              {
                transform: `translate3d(${dx}px, ${dy}px, 0)`,
              },
              {
                transform:
                  'translate3d(0, 0, 0)',
              },
            ],
            {
                            duration: 420,
              easing:
                               'cubic-bezier(0.45, 0, 0.55, 1)',
            }
          );
        }
      }
    });
    prevPosRef.current = nextPos;
  }, [orderKey]);
  const counts: Record<string, number> = {};
  allGroups.forEach((g) => { counts[g.id] = 0; });
  p.notes.forEach((n) => {
    const id = resolveGroup(n.group, allGroups);
    counts[id] = (counts[id] ?? 0) + 1;
  });
  const q = (p.searchQuery ?? '').trim().toLowerCase();
  const visibleGroups = q ? allGroups.filter((g) => g.label.toLowerCase().includes(q)) : allGroups;
  const finishDrag = () => {
    const releasedId = drag.draggingId;
    if (releasedId) {
      justDraggedAtRef.current = Date.now();
      const { x, y } = drag.offset;
      const el = gridRef.current?.querySelector<HTMLElement>(`[data-group-id="${releasedId}"]`);
      drag.endDrag();
      if (el && (Math.abs(x) > 1 || Math.abs(y) > 1)) {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [{ transform: `translate3d(${x}px, ${y}px, 0) scale(1.05)` }, { transform: 'translate3d(0, 0, 0) scale(1)' }],
          { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
      return;
    }
    drag.endDrag();
  };
  return (
    <div
      onClick={() => { if (drag.editMode && Date.now() - justDraggedAtRef.current >= 400) drag.setEditMode(false); }}
            onTouchStart={(e) => {
        if (drag.editMode) e.stopPropagation();
      }}
      onTouchMove={(e) => {
        if (drag.editMode || drag.draggingId) {
          e.stopPropagation();
        }
        if (!drag.draggingId) return;
        const t = e.touches.item(0);
        if (t) drag.moveDrag(t.clientX, t.clientY);
      }}
      onMouseMove={(e) => {
        if (drag.draggingId) {
          drag.moveDrag(e.clientX, e.clientY);
        }
      }}
      onTouchEnd={(e) => {
        if (drag.draggingId || drag.editMode) {
          e.stopPropagation();
        }
        finishDrag();
      }}
      onMouseUp={finishDrag}
            className={`min-h-[70vh] pt-0.5 ${drag.draggingId ? 'touch-none' : ''}`}
    >
            <div
        style={drag.editMode ? { WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' } : undefined}
        className={`mb-3 flex min-h-[26px] items-center justify-between gap-2 px-1 ${
          drag.editMode ? 'sticky top-0 z-30 rounded-xl bg-white/55 py-1.5 shadow-2xs dark:bg-slate-900/55' : ''
        }`}
      >
        <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-teal-900/60 dark:text-teal-300/60">
          {drag.editMode ? 'Сортировка' : 'Группы'}
        </span>
        {drag.editMode ? (
          <div className="flex shrink-0 items-center gap-1.5">
            <button type="button" onClick={cycleCols} aria-label="Сетка групп" style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }} className={GLASS_BTN}>
              <LayoutGrid size={13} strokeWidth={2.3} />
              <span>{cols}</span>
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); drag.setEditMode(false); }} style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }} className={GLASS_BTN}>
              <Check size={13} strokeWidth={2.5} />
              <span>Готово</span>
            </button>
          </div>
        ) : (
          <span className="text-[11px] text-slate-400 dark:text-slate-500">Свайп влево — все заметки</span>
        )}
      </div>
      {visibleGroups.length === 0 ? (
        q ? (
          <div className="mt-14 text-center text-sm text-slate-400 dark:text-slate-500">Группы не найдены</div>
        ) : (
          <div className={`grid ${GRID_CLASS[cols]}`}>
            {Array.from({ length: cols * 2 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl border-2 border-dashed border-teal-400/50 dark:border-teal-600/40" />
            ))}
          </div>
        )
      ) : (
        <div ref={gridRef} onClick={(e) => e.stopPropagation()} className={`relative grid ${GRID_CLASS[cols]}`}>
          {visibleGroups.map((g) => (
            <GroupTileCard
              key={g.id}
              group={g}
              allGroups={allGroups}
              count={counts[g.id] ?? 0}
              columns={cols}
              editMode={drag.editMode}
              isDragging={drag.draggingId === g.id}
              dragOffset={drag.draggingId === g.id ? drag.offset : { x: 0, y: 0 }}
              onTap={() => { if (!drag.consumeLongPress() && !drag.editMode) p.onSelectGroup(g.id); }}
              onStartPress={(x, y) => drag.startPress(g.id, x, y)}
              onCancelPress={drag.clearTimer}
              onStartDrag={(x, y) => drag.startDrag(g.id, x, y)}
              onEdit={() => p.onEditGroup?.(g)}
              onDelete={() => p.onDeleteGroup?.(g.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
