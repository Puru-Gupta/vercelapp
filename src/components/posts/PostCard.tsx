import { formatDistanceToNow } from "date-fns";
import { MessageSquare, Heart, Share2, Pin } from "lucide-react";

interface PostCardProps {
  post: any;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="border border-border bg-card rounded-xl p-5 mb-4 shadow-sm hover:border-muted-foreground/30 transition-colors">
      {post.pinned && (
        <div className="flex items-center text-xs text-muted-foreground mb-3 space-x-1">
          <Pin className="h-3 w-3" />
          <span>Pinned</span>
        </div>
      )}
      <div className="flex items-center space-x-3 mb-4">
        <div className="h-10 w-10 bg-secondary rounded-full overflow-hidden flex items-center justify-center text-muted-foreground font-semibold">
          {post.author.name?.charAt(0).toUpperCase() || "U"}
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-sm">{post.author.name || "Unknown"}</span>
            {post.author.role === "ADMIN" && (
              <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                Pro
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
        </div>
      </div>
      <div className="text-sm whitespace-pre-wrap leading-relaxed">
        {post.content}
      </div>
      <div className="flex justify-between items-center mt-6 pt-4 border-t border-border/50 text-muted-foreground">
        <button className="flex items-center space-x-2 hover:text-primary transition-colors text-sm group">
          <div className="p-1.5 rounded-full group-hover:bg-primary/10">
            <Heart className="h-4 w-4" />
          </div>
          <span>{post._count?.votes || 0}</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-primary transition-colors text-sm group">
          <div className="p-1.5 rounded-full group-hover:bg-primary/10">
            <MessageSquare className="h-4 w-4" />
          </div>
          <span>{post._count?.comments || 0}</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-primary transition-colors text-sm group">
          <div className="p-1.5 rounded-full group-hover:bg-primary/10">
            <Share2 className="h-4 w-4" />
          </div>
        </button>
      </div>
    </div>
  );
}
