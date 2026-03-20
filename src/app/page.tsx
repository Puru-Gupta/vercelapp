import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { CreatePostForm } from "@/components/posts/CreatePostForm";
import { PostCard } from "@/components/posts/PostCard";

export default async function Home() {
  const session = await auth();
  
  const posts = await prisma.post.findMany({
    where: { category: "GENERAL" },
    orderBy: [
      { pinned: "desc" },
      { createdAt: "desc" }
    ],
    include: {
      author: { select: { name: true, image: true, role: true } },
      _count: { select: { comments: true, votes: true } },
    },
  });

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto pt-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Latest from the Hub</h1>
      </div>
      
      {session && <CreatePostForm />}
      
      <div className="space-y-0">
        {posts.length === 0 ? (
          <div className="flex items-center justify-center p-12 border border-border border-dashed rounded-xl bg-secondary/20">
            <p className="text-muted-foreground text-sm">No posts yet. Be the first to share something!</p>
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
