import { classify } from "./classify.js";

export function renderJson(subjects) {
  return JSON.stringify(subjects.map(classify), null, 2);
}
