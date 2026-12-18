import { getHealthAnchorRequirements } from '../../../../../../domains/health/src/public-information/index.ts';

export function GET(request: Request): Response {
  const service = new URL(request.url).searchParams.get('service')?.trim() ?? '';
  return Response.json({
    service,
    requirements: getHealthAnchorRequirements(service),
    liveProviderConfigured: false,
  });
}
