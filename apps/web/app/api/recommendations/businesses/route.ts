import { recommend } from '../_runtime';

export function GET(request: Request): Response {
  return recommend(request, 'businesses');
}
