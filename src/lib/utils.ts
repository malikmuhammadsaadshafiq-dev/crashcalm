export function createErrorResponse(error: string, code: string): { error: string; code: string } {
  return { error, code };
}

export function validateEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export function formatDate(d: Date | string | number): string {
  const date = new Date(d);
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date input");
  }
  return date.toISOString();
}

export function generateId(): string {
  return crypto.randomUUID();
}