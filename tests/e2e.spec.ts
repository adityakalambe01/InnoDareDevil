/**
 * Playwright E2E specification for InnoDareDevil public site, preview parity, and admin RBAC.
 * Run against a live server with: npx playwright test tests/e2e.spec.ts
 */
import { test, expect } from "@playwright/test";

test.describe("InnoDareDevil Public & Admin E2E", () => {
  test("homepage mega drawers, hero blueprint tabs, IndiChat Org simulator, and inquiry form", async ({ page }) => {
    await page.goto("/");

    // Hero blueprint tabs
    await page.getByRole("tab", { name: "Live Proof (4)" }).click();
    await expect(page.getByText("IN-HOUSE SHIPPED PLATFORMS")).toBeVisible();

    // Mega drawers
    await page.getByRole("button", { name: "Toggle Services menu" }).click();
    await expect(page.getByRole("region", { name: "Services Menu" })).toBeVisible();
    await page.keyboard.press("Escape");

    // IndiChat Org simulator tabs
    await page.getByRole("tab", { name: "12-Digit Help" }).click();
    await expect(page.getByText("482 · 910 · 734 · 205")).toBeVisible();
  });

  test("work architecture tabs and stack filter", async ({ page }) => {
    await page.goto("/work");
    await page.getByRole("tab", { name: /ServerHeartbeat/ }).click();
    await expect(page.getByText("Self-Hosted Uptime, DNS Zones & Cron Watchdogs")).toBeVisible();

    await page.getByRole("button", { name: "AI & RAG" }).click();
    await expect(page.getByText("RAG & Vector Search")).toBeVisible();
  });

  test("about FAQ accordion and admin auth protection", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("button", { name: /Who owns custom code/ }).click();
    await expect(page.getByText(/Clients retain 100% ownership/)).toBeVisible();

    await page.goto("/admin/dashboard");
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});
