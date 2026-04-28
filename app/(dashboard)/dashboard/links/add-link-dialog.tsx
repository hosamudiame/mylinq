"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { createLink } from "./actions";
import { Button } from "@/components/ui/button";

export function AddLinkDialog({ disabled }: { disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Ensure URL has a protocol if it doesn't have one
    const url = formData.get("url") as string;
    if (url && !url.startsWith("http://") && !url.startsWith("https://")) {
      formData.set("url", `https://${url}`);
    }

    const form = e.currentTarget;
    startTransition(async () => {
      const result = await createLink({}, formData);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      form.reset();
      setOpen(false);
      toast.success("Link added");
    });
  }

  const inputCls =
    "h-12 px-4 rounded-xl border border-line bg-white text-ink placeholder:text-mute-alt focus:outline-none focus:ring-2 focus:ring-accent-electric focus:border-transparent text-sm transition-shadow w-full";

  return (
    <>
      <Button
        disabled={disabled}
        onClick={() => setOpen(true)}
        className="h-11 px-6 bg-ink text-white font-bold rounded-2xl hover:bg-accent-electric transition-all active:scale-95 shadow-xl shadow-ink/5"
      >
        <Plus className="mr-2 h-4 w-4 stroke-[3px]" />
        Add Link
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a new link</DialogTitle>
            <DialogDescription>
              It will appear at the bottom of your profile page.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-6 px-8 py-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="title" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                  Title
                </label>
                <input
                  id="title"
                  name="title"
                  required
                  maxLength={80}
                  placeholder="My Portfolio"
                  className={inputCls}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="url" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                  URL
                </label>
                <div className="flex h-12 rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-accent-electric focus-within:border-transparent transition-shadow overflow-hidden">
                  <span className="flex items-center px-4 text-sm text-mute-alt border-r border-line bg-surface-low select-none whitespace-nowrap">
                    https://
                  </span>
                  <input
                    id="url"
                    name="url"
                    type="text"
                    required
                    placeholder="example.com"
                    className="flex-1 px-3 text-sm text-ink placeholder:text-mute-alt bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="thumbnail_url" className="text-[11px] font-black uppercase tracking-[0.2em] text-mute-alt px-1">
                  Thumbnail URL <span className="font-medium lowercase opacity-50 tracking-normal">(optional)</span>
                </label>
                <div className="flex h-12 rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-accent-electric focus-within:border-transparent transition-shadow overflow-hidden">
                  <span className="flex items-center px-4 text-sm text-mute-alt border-r border-line bg-surface-low select-none whitespace-nowrap">
                    https://
                  </span>
                  <input
                    id="thumbnail_url"
                    name="thumbnail_url"
                    type="text"
                    placeholder="example.com/image.png"
                    className="flex-1 px-3 text-sm text-ink placeholder:text-mute-alt bg-transparent focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
                className="h-12 px-6 rounded-2xl font-bold text-mute hover:bg-white hover:text-ink active:scale-95 transition-all"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={pending}
                className="h-12 px-10 bg-ink text-white rounded-2xl font-bold hover:bg-accent-electric transition-all shadow-lg shadow-accent-electric/20 active:scale-95"
              >
                {pending ? "Adding…" : "Create Link"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
