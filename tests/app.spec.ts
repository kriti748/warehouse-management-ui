import { test, expect } from "@playwright/test";

test("Login page should load successfully", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  await expect(page.locator("input").nth(0)).toBeVisible();
  await expect(page.locator("input").nth(1)).toBeVisible();
});
