export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";


export class ApiError extends Error {
  status: number;
  field?: string;

  constructor(message: string, status: number, field?: string) {
    super(message);
    this.status = status;
    this.field = field;
  }
}

interface ErrorBody {
  error?: string;
  field?: string;
}

export async function apiGet<TResponse>(path: string): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  const data = (await response.json()) as TResponse | ErrorBody;
  if (!response.ok) {
    const errorBody = data as ErrorBody;
    throw new ApiError(errorBody.error ?? "Something went wrong.", response.status, errorBody.field);
  }
  return data as TResponse;
}

export async function apiPost<TResponse>(
  path: string,
  body: unknown,
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const text = await response.text();
  const data = text ? (JSON.parse(text) as unknown) : {};

  if (!response.ok) {
    const errorBody = data as ErrorBody;
    throw new ApiError(
      errorBody.error ?? "Something went wrong. Please try again.",
      response.status,
      errorBody.field,
    );
  }

  return data as TResponse;
}
