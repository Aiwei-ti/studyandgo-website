import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const contentId = searchParams.get("contentId");

  const where: any = {};
  if (contentId) where.contentId = contentId;

  const comments = await prisma.comment.findMany({
    where,
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    include: {
      replies: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  // For public view, only return top-level comments (no parent)
  const topLevel = comments.filter((c) => !c.parentId);
  return NextResponse.json(topLevel);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.contentId || !body.content?.trim()) {
      return NextResponse.json({ error: "缺少必要参数" }, { status: 400 });
    }

    const comment = await prisma.comment.create({
      data: {
        contentId: body.contentId,
        parentId: body.parentId || null,
        authorName: body.authorName?.trim() || null,
        authorEmail: body.authorEmail?.trim() || null,
        content: body.content.trim(),
        isAnonymous: body.isAnonymous !== false,
      },
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
