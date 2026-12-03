import type { PresignResponse } from "@/store/api/adsApi";
import { resolveApiBase } from "@/store/api/baseApi";

/**
 * Presign → upload (S3 PUT or local multipart) → return public URL + key.
 * Caller should show local object URL preview while uploading.
 */
export async function uploadViaPresign(opts: {
  file: File;
  accessToken: string;
  getPresign: (args: {
    contentType: string;
    fileName?: string;
    folder?: string;
  }) => Promise<PresignResponse>;
  folder?: string;
}): Promise<{ publicUrl: string; key: string }> {
  const contentType = opts.file.type || "image/jpeg";
  const presign = await opts.getPresign({
    contentType,
    fileName: opts.file.name,
    folder: opts.folder ?? "ads",
  });

  if (presign.mode === "s3") {
    const res = await fetch(presign.uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Type": contentType,
        ...(presign.headers ?? {}),
      },
      body: opts.file,
    });
    if (!res.ok) {
      throw new Error(`S3 upload failed (${res.status})`);
    }
    return { publicUrl: presign.publicUrl, key: presign.key };
  }

  const form = new FormData();
  form.append("file", opts.file);
  const uploadUrl = presign.uploadUrl.startsWith("http")
    ? presign.uploadUrl
    : `${resolveApiBase()}${presign.uploadUrl}`;
  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${opts.accessToken}`,
    },
    body: form,
  });
  if (!res.ok) {
    let message = `Upload failed (${res.status})`;
    try {
      const data = (await res.json()) as { message?: string | string[] };
      if (Array.isArray(data.message)) message = data.message.join(", ");
      else if (typeof data.message === "string") message = data.message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }
  const data = (await res.json()) as { publicUrl?: string; key?: string };
  return {
    publicUrl: data.publicUrl || presign.publicUrl,
    key: data.key || presign.key,
  };
}
