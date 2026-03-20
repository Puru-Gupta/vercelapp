import { NextResponse } from "next/server";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { content, title, image, category } = await req.json();

    if (!content) {
      return new NextResponse("Content is required", { status: 400 });
    }

    const post = await prisma.post.create({
      data: {
        content,
        title,
        image,
        category: category || "GENERAL",
        authorId: session.user.id,
      },
      include: {
        author: {
          select: { name: true, image: true, role: true },
        },
      },
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error("[POSTS_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const posts = await prisma.post.findMany({
      where: category ? { category } : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        author: {
          select: { name: true, image: true, role: true },
        },
        _count: {
          select: { comments: true, votes: true },
        },
      },
    });

    return NextResponse.json(posts);
  } catch (error) {
    console.error("[POSTS_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
