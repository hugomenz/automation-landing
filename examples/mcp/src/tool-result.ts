export class ToolError extends Error {
  constructor(readonly code: string, message: string) {
    super(message);
  }
}

export function asToolResult<T extends Record<string, unknown>>(action: () => T) {
  try {
    return { structuredContent: action() };
  } catch (error) {
    if (!(error instanceof ToolError)) throw error;

    return {
      isError: true as const,
      content: [{ type: 'text' as const, text: `${error.code}: ${error.message}` }],
    };
  }
}
