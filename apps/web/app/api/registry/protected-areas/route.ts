import { DEFAULT_PROTECTED_AREAS } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';

export function GET(): Response {
  return Response.json({ protectedAreas: DEFAULT_PROTECTED_AREAS });
}
