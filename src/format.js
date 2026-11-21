import { classify } from "./classify.js";

export function markdown(subjects) {
  const changes = subjects.map(classify);
  const sections = [];
  for (const section of ["Features", "Fixes", "Other changes"]) {
    const bullets = changes.filter((change) => change.section === section)
      .map((change) => "- " + change.title);
    if (bullets.length) sections.push("## " + section + "\n\n" + bullets.join("\n"));
  }
  return sections.join("\n\n");
}
