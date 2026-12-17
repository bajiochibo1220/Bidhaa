import { SharedHandoffStore } from '../../../../../packages/shared-kernel/src/handoffs/index';

type RuntimeGlobal = typeof globalThis & { bidhaaLinkHandoffStore?: SharedHandoffStore };
const runtime = globalThis as RuntimeGlobal;
runtime.bidhaaLinkHandoffStore ??= new SharedHandoffStore();
export const handoffStore = runtime.bidhaaLinkHandoffStore;

export function authenticateHandoff(request: Request): { readonly userId: string; readonly role: 'public' | 'admin' | 'provider' } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || (role !== 'public' && role !== 'admin' && role !== 'provider')) return null;
  return Object.freeze({ userId, role });
}

export function handoffJson(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}
