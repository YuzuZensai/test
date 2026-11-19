export function markdown(subjects) {
  return subjects.map((subject) => "- " + subject).join("\n");
}
