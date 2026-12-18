import { getHealthHandoffTypes } from '../../../../../../domains/health/src/public-information/index.ts';

export function GET(): Response {
  return Response.json({
    handoffs: getHealthHandoffTypes(),
    liveDestinationsConfigured: false,
  });
}
