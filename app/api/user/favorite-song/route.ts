import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { favoriteSong } = await req.json();
  if (!favoriteSong || typeof favoriteSong !== "string") {
    return NextResponse.json({ error: "Invalid song" }, { status: 400 });
  }

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: { favoriteSong: favoriteSong.trim() },
    select: { favoriteSong: true },
  });

  return NextResponse.json(user);
}
