export type Signature = { name: string; args: Record<string, string>; result: string };
export type Language = "python" | "java" | "cpp";

function typeName(type: string, language: Language): string {
  if (type.endsWith("[]")) {
    const element = typeName(type.slice(0, -2), language);
    return language === "cpp" ? `vector<${element}>` : element + "[]";
  }
  if (type === "str") return language === "java" ? "String" : "string";
  if (type === "bool" && language === "java") return "boolean";
  return type;
}

export function template(signature: Signature, language: Language, body?: string) {
  const { name, args, result } = signature;
  if (language === "python")
    return `def ${name}(${Object.keys(args).join(", ")}):\n    # Write your solution here\n    pass`;
  const parameters = Object.entries(args)
    .map(([key, type]) => typeName(type, language) + " " + key)
    .join(", ");
  const method = `${typeName(result, language)} ${name}(${parameters})`;
  if (language === "java") {
    return `import java.util.*;

class Solution {
    static ${method} {
        ${body ?? 'throw new UnsupportedOperationException("Write your solution here");'}
    }
}`;
  }
  return `#include <bits/stdc++.h>
using namespace std;

${method} {
    ${body ?? "// Write your solution here\n    return {};"}
}`;
}
