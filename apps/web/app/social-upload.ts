export async function uploadSocialAsset({
  uploadUrl,
  file,
  apiKey,
  signature,
  parameters,
  onProgress,
}: {
  readonly uploadUrl: string;
  readonly file: File;
  readonly apiKey: string;
  readonly signature: string;
  readonly parameters: Readonly<Record<string, string>>;
  readonly onProgress?: (percent: number) => void;
}): Promise<string> {
  type UploadChunkResult = { public_id?: string; done?: boolean; error?: { message?: string } };
  const chunkSize = 20 * 1024 * 1024;
  const chunked = file.size > 100 * 1024 * 1024;
  const uploadId = crypto.randomUUID();
  let publicId = '';

  for (let start = 0; start < file.size; start += chunked ? chunkSize : file.size) {
    const end = Math.min(file.size, start + (chunked ? chunkSize : file.size));
    const data = new FormData();
    data.append('file', file.slice(start, end, file.type), file.name);
    data.append('api_key', apiKey);
    data.append('signature', signature);
    for (const [key, value] of Object.entries(parameters)) data.append(key, value);

    let payload: UploadChunkResult | null = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch(uploadUrl, {
          method: 'POST',
          body: data,
          ...(chunked ? { headers: { 'X-Unique-Upload-Id': uploadId, 'Content-Range': `bytes ${start}-${end - 1}/${file.size}` } } : {}),
        });
        const parsed = await response.json().catch(() => null) as UploadChunkResult | null;
        payload = parsed;
        if (!response.ok) throw new Error(payload?.error?.message || 'The storage provider rejected this upload.');
        break;
      } catch (cause) {
        if (attempt === 2) throw cause;
        await new Promise((resolve) => setTimeout(resolve, 500 * (2 ** attempt)));
      }
    }
    if (!payload?.public_id || (chunked && end === file.size && payload.done !== true)) throw new Error('The upload could not be verified.');
    publicId = payload.public_id;
    onProgress?.(Math.round((end / file.size) * 100));
  }

  return publicId;
}
