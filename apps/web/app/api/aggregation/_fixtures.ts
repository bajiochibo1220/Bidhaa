import { OneDirectory, type DirectoryEntity } from '../../../../../packages/shared-kernel/src/aggregation/index.ts';

export const demoDirectoryEntities: readonly DirectoryEntity[] = [
  { id: 'equity', name: 'Equity Bank', category: 'bank', location: 'Nairobi, Kenya', country: 'Kenya', countryCode: 'KE', region: 'Nairobi', rating: 4.5, specialties: ['Retail'], availability: 'available', verification: 'verified', attributes: { founded: 1984, branches: 180, minimumBalance: { amount: 1000, currency: 'KES' }, monthlyFee: { amount: 200, currency: 'KES' } } },
  { id: 'kcb', name: 'KCB', category: 'bank', location: 'Nairobi, Kenya', country: 'Kenya', countryCode: 'KE', region: 'Nairobi', rating: 4.4, specialties: ['Business'], availability: 'available', verification: 'verified', attributes: { founded: 1896, branches: 200, minimumBalance: { amount: 500, currency: 'KES' }, monthlyFee: { amount: 150, currency: 'KES' } } },
  { id: 'aga-khan', name: 'Aga Khan Hospital', category: 'hospital', location: 'Nairobi, Kenya', country: 'Kenya', countryCode: 'KE', region: 'Nairobi', rating: 4.8, specialties: ['Cardiology'], availability: 'available', verification: 'verified' },
  { id: 'demo-cardiology-hospital', name: 'Demo Cardiology Hospital', category: 'hospital', location: 'Nairobi, Kenya', country: 'Kenya', countryCode: 'KE', region: 'Nairobi', landmark: 'Safaricom House', rating: 4.2, specialties: ['Cardiology'], availability: 'available', verification: 'verified' },
  { id: 'uon', name: 'University of Nairobi', category: 'university', location: 'Nairobi, Kenya', country: 'Kenya', countryCode: 'KE', region: 'Nairobi', rating: 4.7, specialties: ['AI', 'PhD'], availability: 'available', verification: 'verified' },
];

export function createDemoDirectory(): OneDirectory {
  const directory = new OneDirectory();
  for (const entity of demoDirectoryEntities) directory.register(entity);
  return directory;
}
