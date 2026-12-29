import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { MAX_FILE_MB } from "@/content/quote";

// Lets the quote form upload one photo or file straight to Vercel Blob. Needs
// BLOB_READ_WRITE_TOKEN, which Vercel adds when a Blob store is connected.

const TYPES = ["image/*", "application/pdf", "application/postscript", "application/illustrator", "application/octet-stream"];
const NAME = /^quotes\/[\w.-]{1,80}\.(jpe?g|png|gif|webp|avif|heic|heif|tiff?|bmp|svg|pdf|ai|eps)$/i;

export async function POST(request: Request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error("Quote upload: no Blob store is connected.");
    return Response.json({ error: "Uploads aren't hooked up yet." }, { status: 503 });
  }
  try {
    const body = (await request.json()) as HandleUploadBody;
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!NAME.test(pathname)) throw new Error("file type");
        return { allowedContentTypes: TYPES, maximumSizeInBytes: MAX_FILE_MB * 1024 * 1024, addRandomSuffix: true };
      },
    });
    return Response.json(result);
  } catch {
    return Response.json({ error: "That file can't be uploaded." }, { status: 400 });
  }
}
