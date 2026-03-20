import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { User as UserIcon } from "lucide-react";
import { PostCard } from "@/components/posts/PostCard";

export default async function ProfilePage() {
  const session = await auth();
  
  if (!session?.user) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <p className="text-muted-foreground">Please sign in to view your profile.</p>
      </div>
    );
  }

  const posts = await prisma.post.findMany({
    where: { authorId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { name: true, image: true, role: true } },
      _count: { select: { comments: true, votes: true } },
    },
  });

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto pt-10">
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-8 flex items-center space-x-6">
        <div className="h-20 w-20 bg-secondary rounded-full flex items-center justify-center text-muted-foreground">
          <UserIcon className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{session.user.name || "User"}</h1>
          <p className="text-muted-foreground">{session.user.email}</p>
          <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary">
            {session.user.role}
          </div>
        </div>
      </div>
      
      <h2 className="text-xl font-semibold mb-4">Your Posts ({posts.length})</h2>
      <div className="space-y-0">
        {posts.length === 0 ? (
          <div className="flex items-center justify-center p-12 border border-border border-dashed rounded-xl bg-secondary/20">
            <p className="text-muted-foreground text-sm">You haven&apos;t posted anything yet.</p>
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
