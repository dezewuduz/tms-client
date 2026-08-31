import { test, expect } from "@playwright/test";

test("admin approves a pending enrollment", async ({ page }) => {
  // Route is /instructor-dashboard, not /dashboard
  await page.goto("/instructor-dashboard");

  await expect(page.getByRole("heading", { name: /command center/i })).toBeVisible();

  const firstApprove = page.getByRole("button", { name: "Approve" }).first();
  await firstApprove.click();

  await expect(page.getByText("Approved").first()).toBeVisible();
});