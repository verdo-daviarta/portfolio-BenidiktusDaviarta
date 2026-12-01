import { test, expect } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import { certifications } from "../src/data/certifications";
import { educationDocuments } from "../src/data/education";
import { gallery } from "../src/data/gallery";
import { portfolioSections } from "../src/data/portfolio-sections";

for (const width of [390, 768, 1440]) {
  test(`portfolio directory and detail pages work at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/portfolio");
    await expect(page.locator(".directory-card")).toHaveCount(4);
    await expect(page.locator(".work-gallery")).toHaveCount(0);
    for (const section of portfolioSections) {
      const card = page.locator(
        `.directory-card[href="/portfolio/${section.slug}"]`,
      );
      await card.click();
      await expect(page).toHaveURL(`/portfolio/${section.slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        section.title,
      );
      if (section.slug === "work-gallery") {
        await expect(page.locator(".gallery-item")).toHaveCount(gallery.length);
        await page.getByRole("button", { name: "Source", exact: true }).click();
        await expect(page.locator(".gallery-item")).toHaveCount(
          gallery.filter((item) => item.type === "repository").length,
        );
        await page.locator(".gallery-preview").first().click();
        await expect(page.getByRole("dialog")).toBeVisible();
        await page.keyboard.press("Escape");
      }
      if (section.slug === "certifications") {
        const records = page.locator(".credential-record");
        await expect(records).toHaveCount(certifications.length);
        await page.getByRole("button", { name: "SAP", exact: true }).click();
        await expect(records).toHaveCount(2);
        for (const certificate of certifications.filter(
          ({ category }) => category === "SAP",
        )) {
          const preview = page.getByRole("button", {
            name: `Preview ${certificate.title}`,
            exact: true,
          });
          await expect(
            page.getByRole("link", { name: `Verify ${certificate.title}` }),
          ).toHaveAttribute("href", certificate.verificationUrl);
          await preview.click();
          const dialog = page.getByRole("dialog", { name: certificate.title });
          await expect(dialog.getByRole("img")).toBeVisible();
          await page.keyboard.press("Escape");
          await expect(dialog).toBeHidden();
          await expect(preview).toBeFocused();
        }
        await page.getByRole("button", { name: "ISO Standards" }).click();
        await expect(records).toHaveCount(2);
        for (const certificate of certifications.filter(
          ({ category }) => category === "ISO Standards",
        )) {
          await expect(
            page.getByRole("link", { name: `Preview ${certificate.title}` }),
          ).toHaveAttribute("href", certificate.verificationUrl);
          const pdf = await page.request.get(certificate.verificationUrl);
          expect(pdf.ok()).toBe(true);
          expect(pdf.headers()["content-type"]).toContain("application/pdf");
        }
        await page.getByRole("button", { name: "All", exact: true }).click();
        await expect(records).toHaveCount(certifications.length);
      }
      if (section.slug === "education") {
        const titles = page.locator(".credential-record h2");
        await expect(titles).toHaveText(
          educationDocuments.map(({ title }) => title),
        );
        await expect(page.locator(".gallery-filters")).toHaveCount(0);
        for (const { title, verificationUrl } of educationDocuments) {
          await expect(
            page.getByRole("link", { name: `Preview ${title}` }),
          ).toHaveAttribute("href", verificationUrl);
          const pdf = await page.request.get(verificationUrl);
          expect(pdf.ok()).toBe(true);
          expect(pdf.headers()["content-type"]).toContain("application/pdf");
        }
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
      ).toBe(false);
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(audit.violations).toEqual([]);
      await page
        .getByRole("link", { name: "Back to portfolio", exact: true })
        .click();
      await expect(page).toHaveURL("/portfolio#explore");
    }
    await page.goto("/projects/command-center");
    await expect(
      page.getByRole("heading", {
        name: "Work Gallery",
        exact: true,
        level: 2,
      }),
    ).toHaveClass("sidebar-gallery-heading");
  });
}

test("gallery deep links resume after entry and unknown sections return 404", async ({
  page,
  context,
}) => {
  await context.clearCookies();
  await page.goto("/portfolio/work-gallery");
  await expect(page).toHaveURL(/next=/);
  await page.getByRole("button", { name: "Skip test", exact: true }).click();
  await expect(page).toHaveURL("/portfolio/work-gallery");
  await expect(page.locator(".gallery-item")).toHaveCount(gallery.length);
  const response = await page.goto("/portfolio/unknown-section");
  expect(response?.status()).toBe(404);
});
