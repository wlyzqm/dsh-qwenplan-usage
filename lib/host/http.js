/**
 * Small HTTP helpers shared by the plugin's same-origin routes.
 */

/** Answer one JSON payload. */
export function sendJson(response, status, body) {
  const payload = JSON.stringify(body);
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(payload),
    'cache-control': 'no-store',
  });
  response.end(payload);
}

/** True when the request carries no cross-origin Origin header. */
export function sameOrigin(request) {
  const origin = request.headers?.origin;
  if (origin === undefined) return true;
  if (typeof origin !== 'string' || origin.length === 0) return false;
  const host = request.headers?.host;
  if (typeof host !== 'string' || host.length === 0) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** True when the request method equals `expected`. */
export function isMethod(request, expected) {
  return (request.method ?? 'GET').toUpperCase() === expected;
}

/** Read one JSON request body, or undefined when it is empty, oversized, or malformed. */
export async function readBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 16_384) return undefined;
    chunks.push(chunk);
  }
  if (chunks.length === 0) return undefined;
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return undefined;
  }
}
