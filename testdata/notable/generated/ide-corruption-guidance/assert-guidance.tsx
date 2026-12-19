import { expect, it } from "vitest";
const text = (container) => container.textContent ?? "";
const button = (label) =>
  [...document.querySelectorAll("button")].find((node) => node.textContent === label);
it("shows repair guidance", async () => {
  expect(text(document.body)).toContain("Update or reinstall it.");
  button("See what is sent").click();
});
