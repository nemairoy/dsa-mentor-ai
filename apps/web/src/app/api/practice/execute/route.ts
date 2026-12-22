import { CompilerUnavailable } from "@/core/practice/providers";
import { executeCodeSamples } from "@/core/practice/execute";
import { NextResponse } from "next/server";
import { z } from "zod";

import { parseJsonRequest } from "@/lib/parse-json-request";
import { rateLimit } from "@/lib/rate-limit";
import { getCurrentSession } from "@/lib/session";

export const runtime = "nodejs";
export const maxDuration = 75;

const executeSchema = z.object({
  language: z.enum(["python", "java", "cpp"]),
  code: z.string().min(1).max(20000),
  functionName: z
    .string()
    .max(120)
    .regex(/^[A-Za-z_]\w*$/),
  testCases: z
    .array(
      z.object({
        input: z.string().min(1).max(4000),
        output: z.string().max(4000),
        explanation: z.string().optional(),
      }),
    )
    .min(1)
    .max(5),
});

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ detail: "Authentication is required" }, { status: 401 });
  }

  const parsed = await parseJsonRequest(request, executeSchema, "Enter valid code and test cases");
  if (!parsed.success) return parsed.response;
  const body = parsed.data;

  const limit = await rateLimit(`code-execution:${session.user.id}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { detail: "Too many code executions. Please wait briefly and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds ?? 60) } },
    );
  }
  try {
    return NextResponse.json(
      await executeCodeSamples(body.language, body.code, body.functionName, body.testCases),
    );
  } catch (error) {
    if (error instanceof CompilerUnavailable) {
      return NextResponse.json({ detail: error.message, code: "compiler_unavailable" }, { status: 503 });
    }
    throw error;
  }
}
