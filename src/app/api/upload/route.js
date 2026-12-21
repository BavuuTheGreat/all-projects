import { put } from "@vercel/blob"

// Needs BLOB_READ_WRITE_TOKEN in .env.local (Vercel → Storage → Blob).
export async function POST(request) {
  const file = (await request.formData()).get("file")

  if (!(file instanceof File) || !file.type.startsWith("image/")) {
    return Response.json({ error: "Please upload an image file" }, { status: 400 })
  }
  if (file.size > 4 * 1024 * 1024) {
    return Response.json({ error: "Image must be under 4MB" }, { status: 400 })
  }

  try {
    const blob = await put(`avatars/${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    })
    return Response.json({ url: blob.url })
  } catch (error) {
    console.error(error)
    return Response.json({ error: "Upload failed, try again" }, { status: 500 })
  }
}
