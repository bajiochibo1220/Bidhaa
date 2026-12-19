import { redirect } from 'next/navigation';

export default function HealthPage(): never {
  redirect('/businesses/health');
}
