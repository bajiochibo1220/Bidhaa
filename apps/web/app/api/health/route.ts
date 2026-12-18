import {
  createHealthPublicBoundary,
  isSafeHealthHandoff,
} from '../../../../../domains/health/src/public-information/index.ts';

export function GET(): Response {
  const largeHospital = createHealthPublicBoundary('large-hospital');
  const smallClinic = createHealthPublicBoundary('small-clinic');
  return Response.json({
    category: 'health',
    subTypes: [],
    operatingModels: {
      largeHospital,
      smallClinic,
    },
    handoff: {
      acceptedProtocol: 'https',
      rejectionRules: 'No embedded credentials or PII query parameters',
      exampleAccepted: isSafeHealthHandoff('https://hospital.example/patient-portal'),
      liveHmsConfigured: false,
    },
  });
}
