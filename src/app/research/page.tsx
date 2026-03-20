import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { CreatePostForm } from "@/components/posts/CreatePostForm";
import { PostCard } from "@/components/posts/PostCard";
import { ShieldAlert } from "lucide-react";

export default async function ResearchPage() {
  const session = await auth();
  
  // Research is admin only (to view or at least to post). Let's make it so only ADMIN can view Research, based on "research (only admins)".
  if (session?.user?.role !== "ADMIN") {
    return (
      <div className="min-h-screen p-6 max-w-2xl mx-auto pt-20 text-center flex flex-col items-center">
        <ShieldAlert className="h-16 w-16 text-primary mb-6 mx-auto opacity-50" />
        <h1 className="text-3xl font-semibold mb-2">Access Denied</h1>
        <p className="text-muted-foreground text-lg">
          The Research area is restricted to Admin & Pro members only.
        </p>
      </div>
    );
  }

  const posts = await prisma.post.findMany({
    where: { category: "RESEARCH" },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { name: true, image: true, role: true } },
      _count: { select: { comments: true, votes: true } },
    },
  });

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto pt-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-primary">Research & Intelligence</h1>
          <p className="text-sm text-muted-foreground mt-1">Exclusive insights for administrators.</p>
        </div>
      </div>
      
      {/* Admins can post to research category */}
      <CreatePostForm category="RESEARCH" />

      <div className="space-y-0">
        {posts.length === 0 ? (
          <div className="flex items-center justify-center p-12 border border-border border-dashed rounded-xl bg-secondary/20">
            <p className="text-muted-foreground text-sm">No research published yet.</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </div>
  );
}
