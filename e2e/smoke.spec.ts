import { test, expect } from "@playwright/test";

// Smoke coverage for the core StylistAI flows against the production build.

test("home page loads with hero call to action", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/stylist|fashion/i);
  // Brand mark in the header.
  await expect(page.locator("header").getByText("STYLIST")).toBeVisible();
  // Hero primary CTA.
  await expect(
    page.getByRole("button", { name: /Get Style Recommendations/i })
  ).toBeVisible();
});

test("primary nav is present on the landing page", async ({ page }) => {
  await page.goto("/");
  for (const label of ["Home", "Outfits", "Inspirations"]) {
    await expect(page.getByRole("link", { name: label }).first()).toBeVisible();
  }
});

test("navigating to Get Started reaches the style-advice route", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: /Get Style Recommendations/i })
    .click();
  await expect(page).toHaveURL(/\/style-advice/);
});

test("unknown routes render the 404 page", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(page.getByText("404 Error")).toBeVisible();
  await expect(page.getByText("Page Not Found")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Return to Home/i })
  ).toBeVisible();
});
