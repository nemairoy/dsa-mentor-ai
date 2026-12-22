type Language = "python" | "java" | "cpp";
type Submission = {
  token?: string;
  stdout?: string | null;
  stderr?: string | null;
  compile_output?: string | null;
  message?: string | null;
  status?: { id?: number; description?: string };
};

export class CompilerUnavailable extends Error {
  constructor() {
    super(
      "The compiler is temporarily unavailable. Your code is still in the editor. Please run it again shortly.",
    );
  }
}

function setting(name: string, fallback: number) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

// A gateway can return an HTML error even with a 200 status. Never let the
// upstream body, an execution token or a parser exception reach the student.
async function requestJson<T>(url: string, deadline: number, options: RequestInit = {}): Promise<T> {
  if (deadline <= Date.now()) throw new CompilerUnavailable();
  try {
    const response = await fetch(url, {
      ...options,
      redirect: "error",
      cache: "no-store",
      headers: { Accept: "application/json", ...options.headers },
      signal: AbortSignal.timeout(Math.ceil(deadline - Date.now())),
    });
    if (!response.ok || response.headers.get("content-type")?.includes("text/html"))
      throw new CompilerUnavailable();
    const data = await response.json();
    if (!data || typeof data !== "object") throw new CompilerUnavailable();
    return data;
  } catch {
    throw new CompilerUnavailable();
  }
}

const publicJudge = "https://ce.judge0.com";
function decode(value?: string | null) {
  return value ? Buffer.from(value, "base64").toString("utf8") : "";
}

async function judge(base: string, source: string, language: Language, deadline: number) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.JUDGE0_API_KEY) headers["X-RapidAPI-Key"] = process.env.JUDGE0_API_KEY;
  if (process.env.JUDGE0_RAPIDAPI_HOST) headers["X-RapidAPI-Host"] = process.env.JUDGE0_RAPIDAPI_HOST;
  const { token } = await requestJson<Submission>(
    base + "/submissions?base64_encoded=true&wait=false",
    deadline,
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        source_code: Buffer.from(source, "utf8").toString("base64"),
        language_id: setting(
          "JUDGE0_" + language.toUpperCase() + "_LANGUAGE_ID",
          { cpp: 54, java: 62, python: 71 }[language],
        ),
        cpu_time_limit: setting("JUDGE0_CPU_TIME_LIMIT", 3),
        wall_time_limit: setting("JUDGE0_WALL_TIME_LIMIT", 6),
        memory_limit: setting("JUDGE0_MEMORY_LIMIT_KB", 128000),
      }),
    },
  );
  if (!token || typeof token !== "string") throw new CompilerUnavailable();
  const url =
    base +
    "/submissions/" +
    encodeURIComponent(token) +
    "?base64_encoded=true&fields=stdout,stderr,compile_output,message,status";
  while (Date.now() < deadline) {
    const result = await requestJson<Submission>(url, deadline, { headers });
    const id = result.status?.id;
    if (id === 1 || id === 2) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      continue;
    }
    if (typeof id !== "number" || id === 13 || id < 3 || id > 14) throw new CompilerUnavailable();
    if (id !== 3)
      throw new Error(
        decode(result.compile_output) ||
          decode(result.stderr) ||
          result.status?.description ||
          "Execution failed.",
      );
    return decode(result.stdout);
  }
  throw new CompilerUnavailable();
}

type WandboxResult = {
  status?: string;
  signal?: string;
  compiler_error?: string;
  program_error?: string;
  program_output?: string;
};
const compilerNames = {
  python: /^cpython-3\.12\.\d+$/,
  java: /^openjdk-jdk-21\+\d+$/,
  cpp: /^gcc-13\.\d+\.\d+$/,
};
let compilers: { until: number; names: string[] } | undefined;

async function wandbox(source: string, language: Language, deadline: number) {
  const url = "https://wandbox.org/api/";
  if (!compilers || compilers.until <= Date.now()) {
    const list = await requestJson<{ name: string }[]>(url + "list.json", deadline);
    if (!Array.isArray(list)) throw new CompilerUnavailable();
    compilers = { until: Date.now() + 3_600_000, names: list.map((item) => item?.name) };
  }
  const compiler = compilers.names.find((name) => compilerNames[language].test(name));
  if (!compiler) throw new CompilerUnavailable();
  const result = await requestJson<WandboxResult>(url + "compile.json", deadline, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ compiler, code: source, save: false }),
  });
  if (result.signal) throw new Error("Execution stopped. " + result.signal);
  if (!result.status || !/^\d+$/.test(result.status)) throw new CompilerUnavailable();
  if (result.status !== "0")
    throw new Error(
      result.program_error || result.compiler_error || "The program exited with status " + result.status,
    );
  if (typeof result.program_output !== "string") throw new CompilerUnavailable();
  return result.program_output;
}

export async function runRemote(source: string, language: Language, deadline: number) {
  const base = (process.env.JUDGE0_BASE_URL || publicJudge).trim().replace(/\/+$/, "");
  // Never forward a private judge's code or credentials to a public service.
  const allowBackup =
    base === publicJudge &&
    !process.env.JUDGE0_API_KEY &&
    !process.env.JUDGE0_RAPIDAPI_HOST &&
    process.env.COMPILER_FALLBACK !== "off";
  try {
    const budget = setting("JUDGE0_REQUEST_TIMEOUT_MS", 15000);
    return await judge(base, source, language, Math.min(deadline, Date.now() + budget));
  } catch (error) {
    if (!(error instanceof CompilerUnavailable) || !allowBackup) throw error;
    return wandbox(source, language, deadline);
  }
}
