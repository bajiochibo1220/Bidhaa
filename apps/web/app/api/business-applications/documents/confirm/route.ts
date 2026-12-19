import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { cloudinarySettings, verifyUploadedAsset } from '../_cloudinary';

export async function POST(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!userId) return Response.json({ error: 'Sign in to add verification documents.', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { publicId?: unknown; resourceType?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Uploaded file could not be verified.' }, { status: 400 }); }
  const publicId = typeof body.publicId === 'string' ? body.publicId : '';
  const resourceType = body.resourceType === 'raw' || body.resourceType === 'image' ? body.resourceType : null;
  if (!resourceType || !publicId) return Response.json({ error: 'Uploaded file could not be verified.' }, { status: 400 });
  const settings = cloudinarySettings();
  if (!settings) return Response.json({ error: 'Private document storage is not configured yet.', code: 'DOCUMENT_STORAGE_UNCONFIGURED' }, { status: 503 });
  const asset = await verifyUploadedAsset(settings, resourceType, publicId, userId);
  if (!asset || asset.bytes <= 0 || asset.bytes > 8 * 1024 * 1024 || !(resourceType === 'raw' ? asset.format === 'pdf' : ['jpg', 'jpeg', 'png', 'webp'].includes(asset.format))) return Response.json({ error: 'This file was not found or does not meet the document requirements.' }, { status: 400 });
  try {
    const document = await createDatabaseClient().businessVerificationDocument.upsert({ where: { publicId }, create: { id: randomUUID(), ownerAccountId: userId, publicId, resourceType, format: asset.format, byteSize: asset.bytes }, update: {} });
    if (document.ownerAccountId !== userId) return Response.json({ error: 'This document is already assigned to another account.' }, { status: 409 });
    return Response.json({ documentRef: `cloudinary:${publicId}`, format: document.format, byteSize: document.byteSize });
  } catch { return Response.json({ error: 'Document could not be saved.' }, { status: 503 }); }
}
