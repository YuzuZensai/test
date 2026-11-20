export function classify(subject) {
  const match = /^(feat|fix)(?:\(([^)]+)\))?: (.+)$/.exec(subject);
  if (!match) return { section: "Other changes", title: subject };
  const section = match[1] === "feat" ? "Features" : "Fixes";
  const title = match[2] ? match[2] + ": " + match[3] : match[3];
  return { section, title };
}
