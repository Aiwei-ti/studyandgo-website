import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const data: any = {};

  // Admin reply (creates a child comment)
  if (body.replyContent) {
    await prisma.comment.create({
      data: {
        contentId: body.contentId,
        parentId: id,
        authorName: "管理员",
        content: body.replyContent,
        isAnonymous: false,
      },
    });
  }

  // Toggle pin
  if (body.isPinned !== undefined) {
    data.isPinned = body.isPinned;
  }

  if (Object.keys(data).length > 0) {
    await prisma.comment.update({ where: { id }, data });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  // Delete replies first
  await prisma.comment.deleteMany({ where: { parentId: id } });
  await prisma.comment.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
