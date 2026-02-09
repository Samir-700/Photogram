import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  const fakeImageUrl = "https://placehold.co/600x600/png";

  return NextResponse.json({
    imageUrl: fakeImageUrl,
  });
}
