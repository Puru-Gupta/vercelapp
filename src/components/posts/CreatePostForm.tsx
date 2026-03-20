"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Image as ImageIcon } from "lucide-react";

export function CreatePostForm({ category = "GENERAL" }: { category?: string }) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      await fetch("/api/posts", {
        method: "POST",
        body: JSON.stringify({ content, category }),
      });
      setContent("");
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="border border-border bg-card p-4 rounded-xl mb-6 shadow-sm">
      <div className="flex space-x-4">
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share something with the Loop..."
            className="w-full bg-transparent resize-none outline-none text-sm placeholder:text-muted-foreground min-h-[60px]"
          />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-3 mt-2">
        <button
          type="button"
          className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/10"
        >
          <ImageIcon className="h-5 w-5" />
        </button>
        <button
          disabled={loading || !content.trim()}
          className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-medium disabled:opacity-50 hover:bg-primary/90 transition-colors"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Post"}
        </button>
      </div>
    </form>
  );
}
