import { test as setup, expect } from "@playwright/test";

setup("authenticate as admin", async ({ page }) => {
  await page.goto("/login");

  await page.locator('input[formcontrolname="username"]').fill(process.env.admin);
  await page.locator('input[formcontrolname="password"]').fill(process.env.Password123!);

  await page.getByRole("button", { name: "Log in" }).click();

  await expect(page.getByRole("heading", { name: /command center/i })).toBeVisible();

  await page.context().storageState({ path: "playwright/.auth/admin.json" });
});