import { expect, test } from "@playwright/test";

test("replays the same CBOM lookup and returns a structured miss for a changed input", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const tool = page.getByRole("region", {
    name: "Rerun a deterministic evidence tool",
  });
  const request = tool.getByLabel("Lookup request");
  const response = tool.getByLabel("Lookup response");
  const button = tool.getByRole("button", { name: "Run component lookup" });
  const state = tool.getByRole("status");

  await expect(request).toContainText("inspect_cbom_component");
  await expect(response).toHaveCount(0);
  await button.press("Enter");
  await expect(response).toContainText('"status": "found"');
  const first = await response.innerText();
  await button.click();
  await expect(state).toContainText("matched byte for byte");
  expect(await response.innerText()).toBe(first);

  const reference = tool.getByLabel("Component reference");
  await reference.selectOption("material-record-key");
  await expect(response).toHaveCount(0);
  await button.click();
  await expect(response).toContainText('"type": "secret-key"');
  await expect(state).toContainText("Response recorded");

  await reference.selectOption("protocol-unlisted");
  await expect(response).toHaveCount(0);
  await button.click();
  await expect(response).toContainText('"status": "not-found"');
  await button.click();
  await expect(state).toContainText("matched byte for byte");
});
