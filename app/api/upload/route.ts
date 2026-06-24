import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import sharp from "sharp";
import { prisma } from "@/lib/prisma";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const file = form.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Image file is required." }, { status: 400 });
  }

  const input = Buffer.from(await file.arrayBuffer());
  const optimized = await sharp(input)
    .rotate()
    .resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toBuffer();

  const metadata = await sharp(optimized).metadata();
  const supabase = getSupabaseAdmin();
  const path = `gallery/${randomUUID()}.webp`;
  const upload = await supabase.storage.from("wedding").upload(path, optimized, {
    contentType: "image/webp",
    upsert: false
  });

  if (upload.error) {
    return NextResponse.json({ error: upload.error.message }, { status: 500 });
  }

  const { data } = supabase.storage.from("wedding").getPublicUrl(path);
  const image = await prisma.galleryImage.create({
    data: {
      url: data.publicUrl,
      alt: String(form.get("alt") ?? "Wedding gallery image"),
      width: metadata.width ?? 1800,
      height: metadata.height ?? 1200
    }
  });

  return NextResponse.json(image);
}
