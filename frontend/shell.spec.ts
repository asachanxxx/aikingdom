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

    await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "dark");
    for (const [i, label] of [
      "Knowledge bases",
      "Conversations",
      "Workflows",
      "Servers",
      "Test suites",
    ].entries()) {
      const card = page.locator(".useCase").nth(i);
      const title = await card.locator("h3").innerText();
      await card.click();
      await expect(page).toHaveURL("http://127.0.0.1:" + (4182 + i) + "/");
      await expect(page.locator("h1")).toHaveText(title);
      if (width < 768)
        await page.getByRole("button", { name: "Navigation" }).click();
      await page.getByRole("link", { name: label, exact: true }).click();
      await page.reload();
      await expect(page.locator("h1")).toHaveText(label);
      await fits();
      await page.getByText("View all products").click();
      await expect(page.locator("#products")).toBeInViewport();
    }
  });
test("Product illustrations support motion preferences and dark mode", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const scenes = page.locator(".productArt svg");
  await expect(scenes).toHaveCount(5);
  const animated = () =>
    scenes.evaluateAll(
      (items) =>
        items.filter((s) => s.getAnimations({ subtree: true }).length).length,
    );
  expect(await animated()).toBe(5);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Dark mode" }).click();
  await expect.poll(animated).toBe(0);
  for (const scene of await scenes.all()) {
    await expect(scene).toBeVisible();
    expect(
      await scene.evaluate((s) => (s as SVGSVGElement).getBBox().width),
    ).toBeGreaterThan(150);
  }
});
