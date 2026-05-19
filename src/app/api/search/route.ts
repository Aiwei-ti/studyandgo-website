import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");

  if (!q || q.length < 1) {
    return NextResponse.json({ items: [] });
  }

  const items = await prisma.content.findMany({
    where: {
      status: "PUBLISHED",
      OR: [
        { title: { contains: q } },
        { content: { contains: q } },
        { summary: { contains: q } },
      ],
    },
    orderBy: { updatedAt: "desc" },
    take: 50,
  });

  return NextResponse.json({ items });
}
