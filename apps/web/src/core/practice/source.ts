type Language = "python" | "java" | "cpp";
export type Sample = { input: string; output: string; explanation?: string };
type Arguments = [string, string][];

export function buildSource(language: Language, code: string, functionName: string, tests: Sample[]) {
  const rows = tests.map((test) => parseAssignments(test.input));
  const keys = rows[0].map(([key]) => key);
  if (
    !/^[A-Za-z_]\w*$/.test(functionName) ||
    !keys.length ||
    new Set(keys).size !== keys.length ||
    rows.some(
      (row) =>
        row.length !== keys.length || row.some(([key], i) => key !== keys[i] || !/^[A-Za-z_]\w*$/.test(key)),
    )
  ) {
    throw new Error("Use the same named parameters in order for each test.");
  }

  // Build one program per run, using fresh argument values on every call.
  if (language === "python") {
    const calls = rows.map((args, i) => {
      const call = pythonCallExpression(code, functionName, args.map(([, v]) => v).join(", "));
      return `    try:
        print("__RESULT__${i}:" + repr(${call}))
    except Exception as error:
        print("__ERROR__${i}:" + repr(error))`;
    });
    return `${code}

if __name__ == "__main__":
${calls.join("\n")}
`;
  }

  if (language === "java") {
    const safeCode = code.replace(/public\s+(?:final\s+)?class\s+Solution\b/, "class Solution");
    return `import java.util.*;\n${safeCode}\n\n${javaRunnerSource(functionName, rows)}`;
  }

  // Infer empty vectors from a nonempty sample of the same parameter.
  const types = keys.map(
    (_, i) => rows.map((row) => cppLiteralType(row[i][1])).sort((a, b) => b.length - a.length)[0],
  );
  const blocks = rows.map((args, i) => {
    const declarations = args
      .map(([, v], j) => `${types[j]} __dsaArg${j} = ${toCppLiteral(v)};`)
      .join("\n    ");
    const call = cppCallExpression(code, functionName, keys.map((_, j) => `__dsaArg${j}`).join(", "));
    return `  try {
    ${declarations}
    auto result = ${call};
    cout << "__RESULT__${i}:" << dsaFormat(result) << endl;
  } catch (const exception& error) {
    cout << "__ERROR__${i}:" << error.what() << endl;
  }`;
  });
  return `#include <bits/stdc++.h>
using namespace std;
${code}
string dsaFormat(bool value) { return value ? "True" : "False"; }
string dsaFormat(const string& value) { return value; }
string dsaFormat(const char* value) { return string(value); }

template <typename T>
string dsaFormat(const T& value) {
  return to_string(value);
}

template <typename T>
string dsaFormat(const vector<T>& values) {
  string output = "[";
  for (size_t i = 0; i < values.size(); ++i) {
    if (i) output += ", ";
    output += dsaFormat(values[i]);
  }
  output += "]";
  return output;
}

template <typename K, typename V>
string dsaFormat(const map<K, V>& values) {
  string output = "{ ";
  bool first = true;
  for (const auto& item : values) {
    if (!first) output += ", ";
    output += dsaFormat(item.first) + ": " + dsaFormat(item.second);
    first = false;
  }
  output += " }";
  return output;
}

template <typename K, typename V>
string dsaFormat(const unordered_map<K, V>& values) {
  string output = "{ ";
  bool first = true;
  for (const auto& item : values) {
    if (!first) output += ", ";
    output += dsaFormat(item.first) + ": " + dsaFormat(item.second);
    first = false;
  }
  output += " }";
  return output;
}

template <typename T>
string dsaFormat(const set<T>& values) {
  string output = "[";
  bool first = true;
  for (const auto& item : values) {
    if (!first) output += ", ";
    output += dsaFormat(item);
    first = false;
  }
  output += "]";
  return output;
}

template <typename T>
string dsaFormat(const unordered_set<T>& values) {
  string output = "[";
  bool first = true;
  for (const auto& item : values) {
    if (!first) output += ", ";
    output += dsaFormat(item);
    first = false;
  }
  output += "]";
  return output;
}

template <typename A, typename B>
string dsaFormat(const pair<A, B>& value) {
  return "[" + dsaFormat(value.first) + ", " + dsaFormat(value.second) + "]";
}

int main() {
${blocks.join("\n")}
  return 0;
}
`;
}

export function grade(tests: Sample[], stdout: string, failure?: string) {
  const lines = stdout.split(/\r?\n/);
  const results = tests.map(({ input, output: expected }, i) => {
    const prefix = `__RESULT__${i}:`;
    const raw = lines.find((line) => line.startsWith(prefix))?.slice(prefix.length);
    const err = `__ERROR__${i}:`;
    const error =
      failure ||
      lines.find((line) => line.startsWith(err))?.slice(err.length) ||
      (raw === undefined ? "Program finished without returning a result." : undefined);
    const actual = raw ?? "";
    return {
      sample: i + 1,
      input,
      expected,
      actual: actual.slice(0, 2000),
      passed: !error && normalizeValue(actual) === normalizeValue(expected),
      error: error?.slice(0, 1800),
    };
  });
  return { ok: results.length > 0 && results.every((r) => r.passed), results };
}
function parseAssignments(input: string) {
  return splitTopLevel(input).map((part) => {
    const index = part.indexOf("=");
    if (index < 1 || !part.slice(index + 1).trim())
      throw new Error("Every parameter needs a name and a value.");
    return [part.slice(0, index).trim(), part.slice(index + 1).trim()] as [string, string];
  });
}

function splitTopLevel(value: string) {
  const parts: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (quote) {
      if (char === "\\") index += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === "'" || char === '"') {
      quote = char;
      continue;
    }
    if (char === "[" || char === "{" || char === "(") depth += 1;
    if (char === "]" || char === "}" || char === ")") depth -= 1;
    if (char === "," && depth === 0) {
      parts.push(value.slice(start, index).trim());
      start = index + 1;
    }
  }

  parts.push(value.slice(start).trim());
  return parts.filter(Boolean);
}

function stringValue(literal: string): string {
  if (literal.startsWith('"')) {
    try {
      const parsed: unknown = JSON.parse(literal);
      if (typeof parsed === "string") return parsed;
    } catch {
      // Legacy examples can also contain Python string literals.
    }
  }
  return literal.slice(1, -1).replace(/\\(['"\\])/g, "$1");
}

function toJavaRawLiteral(value: string): string {
  const trimmed = value.trim();
  if (/^-?\d+$/.test(trimmed)) return `Long.valueOf(${JSON.stringify(trimmed)})`;
  if (/^-?(?:\d+\.\d*|\d*\.\d+)$/.test(trimmed)) return `Double.valueOf(${JSON.stringify(trimmed)})`;
  if (/^(?:True|true)$/.test(trimmed)) return "Boolean.TRUE";
  if (/^(?:False|false)$/.test(trimmed)) return "Boolean.FALSE";
  if (/^(?:None|null)$/.test(trimmed)) return "null";
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return JSON.stringify(stringValue(trimmed));
  }
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return "new java.util.ArrayList<Object>()";
    return `java.util.Arrays.<Object>asList(${splitTopLevel(inner).map(toJavaRawLiteral).join(", ")})`;
  }
  return JSON.stringify(trimmed);
}

function javaRunnerSource(functionName: string, rows: Arguments[]) {
  const rawArguments = rows
    .map((row) => "new Object[]{" + row.map(([, value]) => toJavaRawLiteral(value)).join(", ") + "}")
    .join(",\n      ");
  return `class Main {
  public static void main(String[] args) throws Exception {
    Object[][] cases = new Object[][]{${rawArguments}};
    for (int i = 0; i < cases.length; ++i) {
      try {
        String answer = run(cases[i]);
        System.out.println("__RESULT__" + i + ":" + answer);
      } catch (Exception error) {
        System.out.println("__ERROR__" + i + ":" + error);
      }
    }
  }
  static String run(Object[] raw) throws Exception {
    java.lang.reflect.Method target = null;
    for (java.lang.reflect.Method method : Solution.class.getDeclaredMethods()) {
      if (method.getName().equals(${JSON.stringify(functionName)}) && method.getParameterCount() == raw.length) {
        target = method;
        break;
      }
    }
    if (target == null) throw new IllegalArgumentException("Function ${functionName} with " + raw.length + " parameters was not found");
    target.setAccessible(true);
    Class<?>[] parameterTypes = target.getParameterTypes();
    java.lang.reflect.Type[] genericTypes = target.getGenericParameterTypes();
    Object[] converted = new Object[raw.length];
    for (int i = 0; i < raw.length; i++) converted[i] = convert(raw[i], parameterTypes[i], genericTypes[i]);
    Object instance = java.lang.reflect.Modifier.isStatic(target.getModifiers()) ? null : Solution.class.getDeclaredConstructor().newInstance();
    Object result;
    try {
      result = target.invoke(instance, converted);
    } catch (java.lang.reflect.InvocationTargetException error) {
      Throwable cause = error.getCause();
      throw new RuntimeException(cause == null ? error.getMessage() : cause.toString(), cause);
    }
    return format(result);
  }

  static Object convert(Object value, Class<?> type, java.lang.reflect.Type genericType) throws Exception {
    if (value == null) return null;
    if (type == Object.class) return value;
    if (type == int.class || type == Integer.class) return ((Number) value).intValue();
    if (type == long.class || type == Long.class) return ((Number) value).longValue();
    if (type == double.class || type == Double.class) return ((Number) value).doubleValue();
    if (type == float.class || type == Float.class) return ((Number) value).floatValue();
    if (type == short.class || type == Short.class) return ((Number) value).shortValue();
    if (type == byte.class || type == Byte.class) return ((Number) value).byteValue();
    if (type == boolean.class || type == Boolean.class) return value;
    if (type == String.class) return String.valueOf(value);
    if (type == char.class || type == Character.class) return String.valueOf(value).charAt(0);
    if (type.isArray() && value instanceof java.util.List) {
      java.util.List<?> source = (java.util.List<?>) value;
      Object array = java.lang.reflect.Array.newInstance(type.getComponentType(), source.size());
      for (int i = 0; i < source.size(); i++) {
        java.lang.reflect.Array.set(array, i, convert(source.get(i), type.getComponentType(), type.getComponentType()));
      }
      return array;
    }
    if (java.util.Collection.class.isAssignableFrom(type) && value instanceof java.util.List) {
      java.lang.reflect.Type itemType = Object.class;
      if (genericType instanceof java.lang.reflect.ParameterizedType) {
        itemType = ((java.lang.reflect.ParameterizedType) genericType).getActualTypeArguments()[0];
      }
      Class<?> itemClass = rawClass(itemType);
      java.util.List<Object> output = new java.util.ArrayList<>();
      for (Object item : (java.util.List<?>) value) output.add(convert(item, itemClass, itemType));
      return output;
    }
    if (type.getSimpleName().equals("TreeNode") && value instanceof java.util.List) return buildTree((java.util.List<?>) value, type);
    if (type.getSimpleName().equals("ListNode") && value instanceof java.util.List) return buildList((java.util.List<?>) value, type);
    if (type.isInstance(value)) return value;
    throw new IllegalArgumentException("Unsupported input conversion to " + type.getTypeName());
  }

  static Class<?> rawClass(java.lang.reflect.Type type) {
    if (type instanceof Class) return (Class<?>) type;
    if (type instanceof java.lang.reflect.ParameterizedType) {
      java.lang.reflect.Type raw = ((java.lang.reflect.ParameterizedType) type).getRawType();
      if (raw instanceof Class) return (Class<?>) raw;
    }
    return Object.class;
  }

  static Object buildTree(java.util.List<?> values, Class<?> type) throws Exception {
    if (values.isEmpty() || values.get(0) == null) return null;
    Object root = newNode(type, values.get(0));
    java.util.ArrayDeque<Object> queue = new java.util.ArrayDeque<>();
    queue.add(root);
    int index = 1;
    while (!queue.isEmpty() && index < values.size()) {
      Object parent = queue.remove();
      for (String fieldName : new String[]{"left", "right"}) {
        if (index >= values.size()) break;
        Object item = values.get(index++);
        if (item != null) {
          Object child = newNode(type, item);
          field(type, fieldName).set(parent, child);
          queue.add(child);
        }
      }
    }
    return root;
  }

  static Object buildList(java.util.List<?> values, Class<?> type) throws Exception {
    Object head = null;
    Object tail = null;
    for (Object value : values) {
      Object node = newNode(type, value);
      if (head == null) head = node;
      else field(type, "next").set(tail, node);
      tail = node;
    }
    return head;
  }

  static Object newNode(Class<?> type, Object value) throws Exception {
    Object node;
    try {
      java.lang.reflect.Constructor<?> constructor = type.getDeclaredConstructor(int.class);
      constructor.setAccessible(true);
      node = constructor.newInstance(((Number) value).intValue());
    } catch (NoSuchMethodException missingIntConstructor) {
      try {
        java.lang.reflect.Constructor<?> constructor = type.getDeclaredConstructor(Integer.class);
        constructor.setAccessible(true);
        node = constructor.newInstance(((Number) value).intValue());
      } catch (NoSuchMethodException missingIntegerConstructor) {
        java.lang.reflect.Constructor<?> constructor = type.getDeclaredConstructor();
        constructor.setAccessible(true);
        node = constructor.newInstance();
        java.lang.reflect.Field valueField;
        try { valueField = field(type, "val"); } catch (NoSuchFieldException missingVal) { valueField = field(type, "value"); }
        valueField.set(node, convert(value, valueField.getType(), valueField.getGenericType()));
      }
    }
    return node;
  }

  static java.lang.reflect.Field field(Class<?> type, String name) throws Exception {
    java.lang.reflect.Field result = type.getDeclaredField(name);
    result.setAccessible(true);
    return result;
  }

  static String format(Object value) throws Exception {
    if (value == null) return "None";
    if (value instanceof Boolean) return ((Boolean) value) ? "True" : "False";
    if (value.getClass().isArray()) {
      java.util.List<Object> items = new java.util.ArrayList<>();
      for (int i = 0; i < java.lang.reflect.Array.getLength(value); i++) items.add(java.lang.reflect.Array.get(value, i));
      return format(items);
    }
    if (value instanceof java.lang.Iterable) {
      StringBuilder output = new StringBuilder("[");
      for (Object item : (java.lang.Iterable<?>) value) {
        if (output.length() > 1) output.append(", ");
        output.append(format(item));
      }
      return output.append("]").toString();
    }
    if (value instanceof java.util.Map) {
      java.util.List<String> entries = new java.util.ArrayList<>();
      for (Object entryObject : ((java.util.Map<?, ?>) value).entrySet()) {
        java.util.Map.Entry<?, ?> entry = (java.util.Map.Entry<?, ?>) entryObject;
        entries.add(format(entry.getKey()) + ": " + format(entry.getValue()));
      }
      java.util.Collections.sort(entries);
      return "{" + String.join(", ", entries) + "}";
    }
    if (value.getClass().getSimpleName().equals("ListNode")) {
      java.util.List<Object> items = new java.util.ArrayList<>();
      Object current = value;
      int guard = 0;
      while (current != null && guard++ < 10000) {
        java.lang.reflect.Field valueField;
        try { valueField = field(current.getClass(), "val"); } catch (NoSuchFieldException missingVal) { valueField = field(current.getClass(), "value"); }
        items.add(valueField.get(current));
        current = field(current.getClass(), "next").get(current);
      }
      return format(items);
    }
    return String.valueOf(value);
  }
}
`;
}

function toCppLiteral(value: string): string {
  const trimmed = value.trim();
  if (/^-?\d+$/.test(trimmed)) return trimmed;
  if (trimmed === "True") return "true";
  if (trimmed === "False") return "false";
  if (trimmed === "None" || trimmed === "null") return "-1";
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return JSON.stringify(stringValue(trimmed));
  }
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return "{}";
    return `{${splitTopLevel(inner).map(toCppLiteral).join(", ")}}`;
  }
  return trimmed;
}

function pythonCallExpression(code: string, functionName: string, args: string) {
  return /class\s+Solution\s*[:(]/.test(code)
    ? `Solution().${functionName}(${args})`
    : `${functionName}(${args})`;
}

function cppCallExpression(code: string, functionName: string, args: string) {
  return /class\s+Solution\s*[{:\s]/.test(code)
    ? `Solution().${functionName}(${args})`
    : `${functionName}(${args})`;
}

function cppLiteralType(value: string): string {
  const trimmed = value.trim();
  if (/^-?\d+$/.test(trimmed)) {
    const number = Number(trimmed);
    return Number.isSafeInteger(number) && number >= -2_147_483_648 && number <= 2_147_483_647
      ? "int"
      : "long long";
  }
  if (/^-?(?:\d+\.\d*|\d*\.\d+)$/.test(trimmed)) return "double";
  if (trimmed === "True" || trimmed === "False" || trimmed === "true" || trimmed === "false") return "bool";
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  )
    return "string";
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    const items = splitTopLevel(trimmed.slice(1, -1));
    const itemType = items.map(cppLiteralType).sort((a, b) => b.length - a.length)[0] ?? "int";
    return `vector<${itemType}>`;
  }
  return "long long";
}

function normalizeValue(value: string): string {
  const trimmed = value.trim();
  if (/^(['"]).*\1$/.test(trimmed)) return stringValue(trimmed);
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    return normalizeObjectLike(trimmed);
  }
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return `[${splitTopLevel(trimmed.slice(1, -1)).map(normalizeValue).join(",")}]`;
  }
  if (trimmed.startsWith("(") && trimmed.endsWith(")")) {
    return `[${splitTopLevel(trimmed.slice(1, -1)).map(normalizeValue).join(",")}]`;
  }
  return trimmed
    .replace(/\btrue\b/g, "True")
    .replace(/\bfalse\b/g, "False")
    .replace(/\bnull\b/g, "None")
    .replace(/^['"]|['"]$/g, "");
}

function normalizeObjectLike(value: string): string {
  const inner = value.slice(1, -1).trim();
  if (!inner) return "{}";

  const entries = splitTopLevel(inner).map((part) => {
    const separator = findTopLevelKeyValueSeparator(part);
    if (separator === -1) return normalizeValue(part);
    const key = part
      .slice(0, separator)
      .trim()
      .replace(/^['"]|['"]$/g, "");
    const itemValue = part.slice(separator + 1).trim();
    return `${key}:${normalizeValue(itemValue)}`;
  });

  return `{${entries.sort().join(",")}}`;
}

function findTopLevelKeyValueSeparator(value: string): number {
  let depth = 0;
  let quote: string | null = null;

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (quote) {
      if (char === "\\") index += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === "'" || char === '"') {
      quote = char;
      continue;
    }
    if (char === "[" || char === "{" || char === "(") depth += 1;
    if (char === "]" || char === "}" || char === ")") depth -= 1;
    if ((char === ":" || char === "=") && depth === 0) return index;
  }

  return -1;
}
