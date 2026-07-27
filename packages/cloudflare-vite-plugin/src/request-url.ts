export const resolveWorkerUrl = (
  request: { originalUrl?: string; url?: string },
  address: string | URL,
) => new URL(request.originalUrl ?? request.url ?? "/", address);
