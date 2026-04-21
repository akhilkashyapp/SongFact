import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { song } = await req.json();
  if (!song || typeof song !== "string") {
    return NextResponse.json({ error: "Invalid song" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Tell me one interesting fact about the song "${song}". Keep it to 2-3 sentences.`,
        },
      ],
    });

    const fact = completion.choices[0].message.content;
    return NextResponse.json({ fact });
  } catch (err) {
    console.error("OpenAI error:", err);
    return NextResponse.json({ error: "Failed to generate fact" }, { status: 500 });
  }
}
