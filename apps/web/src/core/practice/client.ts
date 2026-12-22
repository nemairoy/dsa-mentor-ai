export type ExecutionResult = {
  sample: number;
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
  error?: string;
};

export async function postJson<T>(path: string, body: unknown, timeout: number): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeout),
    });
  } catch {
    throw new Error("The service did not respond in time. Your work is still here. Please try again.");
  }
  const data = await response.json().catch(() => null);
  if (response.redirected || response.status === 401) throw new Error("Please sign in again to continue.");
  if (!response.ok || !data || typeof data !== "object") {
    throw new Error(
      typeof data?.detail === "string" && !/<(!doctype|html)\b/i.test(data.detail)
        ? data.detail
        : "The service is temporarily unavailable. Please try again shortly.",
    );
  }
  return data;
}

export async function runSamplesRequest(body: {
  language: string;
  code: string;
  functionName: string;
  testCases: { input: string; output: string }[];
}) {
  const result = await postJson<{ results: ExecutionResult[]; ok: boolean }>(
    "/api/practice/execute",
    body,
    70_000,
  );
  if (
    !Array.isArray(result.results) ||
    !result.results.length ||
    result.results.length !== body.testCases.length
  ) {
    throw new Error("The compiler returned an incomplete result. Please run the tests again.");
  }
  return result;
}

export const compilerNotice =
  "Code and sample inputs may be sent to Judge0 or Wandbox for execution. Leave out passwords and private data.";
