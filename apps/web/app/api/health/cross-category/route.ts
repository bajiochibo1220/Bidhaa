import { getHealthCrossCategoryLinks } from '../../../../../../domains/health/src/public-information/index.ts';

export function GET(request: Request): Response {
  const requirement = new URL(request.url).searchParams.get('requirement')?.trim() ?? '';
  return Response.json({
    requirement,
    categories: getHealthCrossCategoryLinks(requirement),
  });
}
