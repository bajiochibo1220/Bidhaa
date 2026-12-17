# API contract template

## Endpoint

- Method and canonical route
- Ownership domain and API version
- Authentication requirement
- Authorization scope

## Request

- Headers
- Path parameters
- Query parameters
- Body schema
- Idempotency key requirement for mutation endpoints

## Response

- Success status and stable response shape
- Pagination with cursor and bounded page size
- Rate-limit headers and retry guidance
- Typed error shape with stable code, status, message, and request identifier

## Security and reliability

- Reject unauthenticated or unauthorized requests consistently.
- Never expose secrets or internal implementation identifiers.
- Document idempotency behavior and replay handling.
- No endpoint implementation is included by this architecture prompt.
