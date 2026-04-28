"use client";

import { useState, useEffect } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { LinkCard } from "./link-card";
import { reorderLinks } from "../actions";
import { Database } from "@/lib/supabase/types";
import { toast } from "sonner";

type Link = Database["public"]["Tables"]["links"]["Row"];

export function LinkList({
  initialLinks,
  plan,
}: {
  initialLinks: Link[];
  plan: string;
}) {
  const [links, setLinks] = useState(initialLinks);

  // Keep state in sync with server if initialLinks change (e.g. after adding/deleting)
  useEffect(() => {
    setLinks(initialLinks);
  }, [initialLinks]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = links.findIndex((l) => l.id === active.id);
      const newIndex = links.findIndex((l) => l.id === over.id);

      const newLinks = arrayMove(links, oldIndex, newIndex);
      setLinks(newLinks);

      // Persist to server
      const result = await reorderLinks(newLinks.map((l) => l.id));
      if (result.error) {
        toast.error(result.error);
        // Revert on error
        setLinks(links);
      }
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis]}
    >
      <SortableContext items={links} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-2">
          {links.map((link) => (
            <LinkCard key={link.id} link={link} plan={plan} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
