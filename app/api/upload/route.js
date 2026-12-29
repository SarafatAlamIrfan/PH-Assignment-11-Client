import { NextResponse } from "next/server";

const MAX_SIZE = 4 * 1024 * 1024; // 4 MB

// upload an image to imgbb - the API key stays on the server
export async function POST(request) {
  if (!process.env.IMGBB_API_KEY) {
    return NextResponse.json({ message: "Image upload is not configured" }, { status: 500 });
  }

  const formData = await request.formData();
  const file = formData.get("image");

  if (!file || typeof file === "string") {
    return NextResponse.json({ message: "Please choose an image" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ message: "Only image files are allowed" }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ message: "Image must be smaller than 4 MB" }, { status: 400 });
  }

  const body = new FormData();
  body.append("image", file);

  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
      method: "POST",
      body,
    });
    const data = await res.json();
    if (!data.success) {
      return NextResponse.json({ message: "Upload failed, try another image" }, { status: 400 });
    }
    return NextResponse.json({ url: data.data.display_url });
  } catch (error) {
    return NextResponse.json({ message: "Upload failed, please try again" }, { status: 500 });
  }
}
