const origin = 'https://api.mistral.ai';

export function liveMistral(key, request = fetch) {
  if (!key?.trim()) throw new Error('Set MISTRAL_API_KEY in an approved test environment.');

  return async (path, body) => {
    const form = body instanceof FormData;
    const response = await request(origin + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        ...(body !== undefined && !form && { 'Content-Type': 'application/json' }),
      },
      body: body === undefined || form ? body : JSON.stringify(body),
      signal: AbortSignal.timeout(45_000),
      redirect: 'error',
    });

    if (!response.ok) {
      const advice = {
        401: 'Check the test workspace key.',
        402: 'Check API entitlement and available credits.',
        403: 'Check workspace access.',
        429: 'Wait and check the rate limit before running again.',
      }[response.status] ?? 'Inspect the request and remote run history before starting a new run.';
      throw new Error(`Mistral returned HTTP ${response.status}. ${advice}`);
    }

    return response.json();
  };
}

export function fixtureMistral(replies) {
  let next = 0;
  return async (path) => {
    const reply = replies[next++];
    if (!reply || path !== reply[0]) throw new Error(`Unexpected fixture request: ${path}`);
    return structuredClone(reply[1]);
  };
}
