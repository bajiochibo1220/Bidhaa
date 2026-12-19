import { createDatabaseClient } from '@bidhaalink/database';
import { cloudinarySettings, signedPrivateDownloadUrl } from '../../../../business-applications/documents/_cloudinary';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  if (request.headers.get('x-bidhaalink-role')?.trim() !== 'admin' || !request.headers.get('x-bidhaalink-user-id')?.trim()) return Response.json({ error: 'Administrator access is required.' }, { status: 403 });
  const { id } = await context.params;
  const settings = cloudinarySettings();
  if (!settings) return Response.json({ error: 'Private document storage is not configured.' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const application = await database.businessApplication.findUnique({ where: { id }, select: { id: true, documentRefs: true } });
    if (!application) return Response.json({ error: 'Application not found.' }, { status: 404 });
    const ids = application.documentRefs.filter((value) => value.startsWith('cloudinary:')).map((value) => value.slice('cloudinary:'.length));
    const documents = await database.businessVerificationDocument.findMany({ where: { applicationId: id, publicId: { in: ids } } });
    if (documents.length !== ids.length) return Response.json({ error: 'One or more uploaded files are no longer available.' }, { status: 409 });
    return Response.json({ documents: documents.map((document) => ({ id: document.id, format: document.format, byteSize: document.byteSize, downloadUrl: signedPrivateDownloadUrl(settings, document.resourceType as 'raw' | 'image', document.publicId, document.format) })) }, { headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'Documents could not be loaded.' }, { status: 503 }); }
}
