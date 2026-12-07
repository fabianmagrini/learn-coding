import { expect, test } from "@playwright/test";

test("traces hybrid TLS stages and supports keyboard navigation", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const trace = page.getByRole("region", {
    name: "Trace a hybrid TLS handshake",
  });
  const next = trace.getByRole("button", { name: "Next stage" });
  const previous = trace.getByRole("button", { name: "Previous stage" });
  await expect(previous).toBeDisabled();
  await expect(trace.getByText(/encapsulation key followed by/)).toBeVisible();
  await next.press("Enter");
  await expect(trace.getByText(/ciphertext followed by/)).toBeVisible();
  await next.press("Enter");
  await expect(trace.getByText(/Shared material stays local/)).toBeVisible();
  await trace
    .getByRole("button", { name: /Server authentication/ })
    .press("Enter");
  await expect(trace.getByText(/checks the certificate against/)).toBeVisible();
  await next.press("Enter");
  await expect(
    trace.getByText(/client verifies the Finished MAC/),
  ).toBeVisible();
  await next.press("Enter");
  await expect(next).toBeDisabled();
  await previous.press("Enter");
  await expect(
    trace.getByRole("button", { name: /Server Finished/ }),
  ).toHaveAttribute("aria-current", "step");
});
