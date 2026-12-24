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
test("RAG Studio remembers navigation and switches apps", async ({ page }) => {
  await page.goto("http://127.0.0.1:4182/");
  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Expand sidebar" }),
  ).toBeVisible();
  await page.keyboard.press("Control+k");
  await page.getByRole("textbox", { name: "Page name" }).fill("embed");
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Embeddings" })
    .click();
  await expect(page.locator("h1")).toHaveText("Embeddings");
  for (const port of [4183, 4184, 4185, 4186, 4182]) {
    await page.getByRole("button", { name: "Application explorer" }).click();
    await expect(page.locator("#app-list a")).toHaveCount(6);
    await page
      .locator('#app-list a[href="http://127.0.0.1:' + port + '/"]')
      .click();
    await expect(page).toHaveURL("http://127.0.0.1:" + port + "/");
  }
});
for (const [port, label] of [
  [4183, "Reports"],
  [4184, "Run history"],
  [4185, "Connections"],
  [4186, "Comparisons"],
] as const) {
  test("Shared dashboard and navigation on " + port, async ({ page }) => {
    await page.goto("http://127.0.0.1:" + port);
    await expect(page.locator(".studioCards a")).toHaveCount(3);
    await expect(page.locator(".studioName")).toHaveText(await page.title());
    await page.getByRole("button", { name: "Collapse sidebar" }).click();
    await page.reload();
    await expect(
      page.getByRole("button", { name: "Expand sidebar" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Dark mode" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "dark");
    await page.keyboard.press("Control+k");
    await page.getByRole("textbox", { name: "Page name" }).fill(label);
    await page.getByRole("dialog").getByRole("link", { name: label }).click();
    await expect(page.locator("h1")).toHaveText(label);
    await page.setViewportSize({ width: 320, height: 760 });
    await page.getByRole("button", { name: "Navigation" }).click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: "Overview" })
      .click();
    await expect(page.locator(".studioCards")).toBeVisible();
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          document.querySelector("main")!.scrollWidth <=
            document.querySelector("main")!.clientWidth,
      ),
    ).toBeTruthy();
  });
}
