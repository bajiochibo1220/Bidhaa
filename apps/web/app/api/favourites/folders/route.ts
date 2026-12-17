import { authenticate, favouritesJson, favouritesStore } from '../_runtime';

export function GET(request: Request): Response {
  const user = authenticate(request);
  if (!user) return favouritesJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  return favouritesJson({ folders: favouritesStore.listFolders(user.userId) });
}

export async function POST(request: Request): Promise<Response> {
  const user = authenticate(request);
  if (!user) return favouritesJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { name?: unknown; icon?: unknown };
  try {
    body = await request.json();
  } catch {
    return favouritesJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.name !== 'string' || !body.name.trim()) return favouritesJson({ error: 'Folder name is required', code: 'VALIDATION' }, 400);
  const folder = favouritesStore.createFolderForUser(user.userId, body.name, typeof body.icon === 'string' ? body.icon : 'folder');
  return favouritesJson({ folder, event: 'favourites.folder.created' }, 201);
}
