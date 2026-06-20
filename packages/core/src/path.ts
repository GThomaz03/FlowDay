export function joinPath(...parts: string[]): string {
  if (parts.length === 0) return "";
  const sep = parts[0].includes("\\") ? "\\" : "/";
  return parts
    .map((part, index) => {
      if (index === 0) return part.replace(/[\\/]+$/, "");
      return part.replace(/^[\\/]+/, "").replace(/[\\/]+$/, "");
    })
    .filter(Boolean)
    .join(sep);
}
