import { test, expect } from "@playwright/test";
for (const width of [320, 390, 768, 1440, 1920])
  test("Shell navigation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await expect(page.locator(".useCase")).toHaveCount(5);
    const fits = () =>
      expect(
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      ).resolves.toBeTruthy();
    await fits();
    await page.getByRole("button", { name: "Dark mode" }).click();
    await page.getByText("Open app").click();
    await expect(page.locator("h1")).toHaveText("RAG Studio");
    await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "dark");
    for (let i = 0; i < 5; i++) {
      if (width < 768)
        await page.getByRole("button", { name: "Products" }).click();
      const item = page.locator("#sidebar a").nth(i);
      const name = await item.innerText();
      await item.click();
      await expect(page.locator("h1")).toHaveText(name);
      await fits();
    }
    await page.getByText("View all products").click();
    await expect(page.locator("#products")).toBeInViewport();
  });
