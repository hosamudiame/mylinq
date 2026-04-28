"use client";

import { useState, useTransition } from "react";
import { GripVertical, Trash2, Pencil, ExternalLink, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toggleLink, deleteLink, updateLink } from "../actions";
import { Database } from "@/lib/supabase/types";
import { Button } from "@/components/ui/button";

type Link = Database["public"]["Tables"]["links"]["Row"];

export function LinkCard({ link, plan }: { link: Link; plan: string }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [pending, startTransition] = useTransition();

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: link.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
    opacity: isDragging ? 0.6 : 1,
  };

  function onToggle(checked: boolean) {
    startTransition(async () => {
      const result = await toggleLink(link.id, checked);
      if (result.error) toast.error(result.error);
    });
  }

  function onDelete() {
    startTransition(async () => {
      const result = await deleteLink(link.id);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Link deleted");
        setIsDeleting(false);
      }
    });
  }

  function onUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Ensure URL has a protocol if it doesn't have one
    const url = formData.get("url") as string;
    if (url && !url.startsWith("http://") && !url.startsWith("https://")) {
      formData.set("url", `https://${url}`);
    }

    const thumbnailUrl = formData.get("thumbnail_url") as string;
    if (thumbnailUrl && !thumbnailUrl.startsWith("http://") && !thumbnailUrl.startsWith("https://")) {
      formData.set("thumbnail_url", `https://${thumbnailUrl}`);
    }

    startTransition(async () => {
      const result = await updateLink(link.id, {
        title: formData.get("title") as string,
        url: formData.get("url") as string,
        thumbnail_url: (formData.get("thumbnail_url") as string) || null,
        scheduled_start: formData.get("scheduled_start")
          ? new Date(formData.get("scheduled_start") as string).toISOString()
          : null,
        scheduled_end: formData.get("scheduled_end")
          ? new Date(formData.get("scheduled_end") as string).toISOString()
          : null,
      });
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Link updated");
        setIsEditing(false);
      }
    });
  }

  const inputCls =
    "h-12 px-4 rounded-xl border border-line bg-white text-ink placeholder:text-mute-alt focus:outline-none focus:ring-2 focus:ring-accent-electric focus:border-transparent text-sm transition-shadow w-full";

  return (
    <div ref={setNodeRef} style={style}>
      <div className="bg-paper border border-line rounded-2xl flex items-center gap-3 p-4 group hover:border-accent-electric/30 transition-colors">
        {/* Drag handle */}
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-mute-alt hover:text-mute transition-colors p-1"
        >
          <GripVertical className="h-5 w-5" />
        </div>

        {/* Thumbnail */}
        {link.thumbnail_url ? (
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={link.thumbnail_url} alt="" className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-low text-mute-alt">
            <ImageIcon className="h-5 w-5" />
          </div>
        )}

        {/* Title + URL */}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <span className="truncate font-semibold text-sm text-ink">{link.title}</span>
            <a href={link.url} target="_blank" rel="noreferrer" className="text-mute-alt hover:text-accent-electric transition-colors shrink-0">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <span className="truncate text-xs text-mute">{link.url}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex flex-col items-end gap-1">
            <span className="text-[10px] uppercase tracking-wider text-mute font-semibold">
              {link.click_count} clicks
            </span>
            <Switch checked={link.is_enabled} onCheckedChange={onToggle} disabled={pending} />
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsEditing(true)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-mute hover:text-ink hover:bg-surface-low transition-colors"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsDeleting(true)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-mute hover:text-red-500 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Link</DialogTitle>
            <DialogDescription>Update your link details and configuration.</DialogDescription>
          </DialogHeader>
          <form onSubmit={onUpdate} className="flex flex-col gap-6">
            <div className="flex flex-col gap-6 px-8 py-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-title" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                  Title
                </label>
                <input id="edit-title" name="title" defaultValue={link.title} required maxLength={80} className={inputCls} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-url" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                  URL
                </label>
                <div className="flex h-12 rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-accent-electric focus-within:border-transparent transition-shadow overflow-hidden">
                  <span className="flex items-center px-4 text-sm text-mute-alt border-r border-line bg-surface-low select-none whitespace-nowrap">
                    https://
                  </span>
                  <input
                    id="edit-url"
                    name="url"
                    type="text"
                    defaultValue={link.url.replace(/^https?:\/\//, "")}
                    required
                    className="flex-1 px-3 text-sm text-ink placeholder:text-mute-alt bg-transparent focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-thumbnail" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                  Thumbnail URL <span className="font-medium lowercase opacity-50 tracking-normal">(optional)</span>
                </label>
                <div className="flex h-12 rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-accent-electric focus-within:border-transparent transition-shadow overflow-hidden">
                  <span className="flex items-center px-4 text-sm text-mute-alt border-r border-line bg-surface-low select-none whitespace-nowrap">
                    https://
                  </span>
                  <input
                    id="edit-thumbnail"
                    name="thumbnail_url"
                    type="text"
                    defaultValue={link.thumbnail_url?.replace(/^https?:\/\//, "") ?? ""}
                    placeholder="example.com/image.png"
                    className="flex-1 px-3 text-sm text-ink placeholder:text-mute-alt bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              {plan === "pro" ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="edit-start" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                      Start
                    </label>
                    <input id="edit-start" name="scheduled_start" type="datetime-local" defaultValue={link.scheduled_start ? new Date(link.scheduled_start).toISOString().slice(0, 16) : ""} className={inputCls} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="edit-end" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                      End
                    </label>
                    <input id="edit-end" name="scheduled_end" type="datetime-local" defaultValue={link.scheduled_end ? new Date(link.scheduled_end).toISOString().slice(0, 16) : ""} className={inputCls} />
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-accent-electric/10 bg-accent-tint/50 p-4 text-[11px] text-accent-electric font-bold flex items-center justify-between uppercase tracking-wider">
                  <span>Upgrade to Pro to schedule links.</span>
                  <Button variant="link" size="sm" className="h-auto p-0 text-accent-electric font-black uppercase tracking-tighter">Upgrade →</Button>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="h-12 px-6 rounded-2xl font-bold text-mute hover:bg-white hover:text-ink active:scale-95 transition-all">
                Cancel
              </Button>
              <Button type="submit" disabled={pending} className="h-12 px-10 bg-ink text-white rounded-2xl font-bold hover:bg-accent-electric transition-all shadow-lg shadow-accent-electric/20 active:scale-95">
                {pending ? "Saving…" : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={isDeleting} onOpenChange={setIsDeleting}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Link</DialogTitle>
            <DialogDescription>
              This will permanently remove the link and its click data. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsDeleting(false)}
              disabled={pending}
              className="h-12 px-6 rounded-2xl font-bold text-mute"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={onDelete}
              disabled={pending}
              className="h-12 px-8 rounded-2xl font-bold bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20 active:scale-95 transition-all"
            >
              {pending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
