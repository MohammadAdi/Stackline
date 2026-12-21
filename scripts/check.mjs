import { chromium } from "playwright";
import { existsSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";

const base = process.env.TEST_URL || "http://127.0.0.1:3000";
const folder = "docs/previews";
mkdirSync(folder, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
});
const errors = [];
const posted = [];
const views = [
  ["desktop", 1440, 900],
  ["laptop", 1280, 800],
  ["tablet", 768, 1024],
  ["mobile", 390, 844],
];
try {
  for (const [name, width, height] of views) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(4500);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("request", (r) => {
      if (r.method() !== "GET") posted.push(r.url());
    });
    page.on("request", (r) => {
      if (new URL(r.url()).origin !== new URL(base).origin)
        errors.push("unexpected origin");
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    const hero = page.locator("#home");
    assert.equal(await hero.locator("img").count(), 1);
    assert.equal(await hero.locator(".hero-photo img").count(), 1);
    const founder = await page.locator("#about .byline h3").innerText();
    assert.ok(!(await hero.innerText()).includes(founder));
    assert.equal(
      await hero.locator("h1").textContent(),
      "Tech hiring, made personal.",
    );
    assert.equal(
      await hero.locator(".lead").textContent(),
      "We get to know your team and what you're looking for before introducing you to candidates.",
    );
    assert.equal(await page.locator("#services + #approach").count(), 1);
    assert.match(await page.locator("#approach").innerText(), /11 years/);
    assert.deepEqual(
      await page.locator("#what-you-receive dt").allTextContents(),
      ["Relevant candidates", "Technical insight", "Personal introductions"],
    );
    assert.equal(await page.locator("main ol").count(), 1);
    assert.equal(
      await page.getByRole("tablist", { name: "How we work" }).count(),
      1,
    );
    assert.equal(await page.locator(".process ol li").count(), 4);
    const screenshot = (file, fullPage = false) =>
      page.screenshot({
        path: folder + "/" + file + ".png",
        fullPage,
        animations: "disabled",
      });
    const fit = async () =>
      assert.deepEqual(
        await page
          .evaluate(() => [
            document.documentElement.scrollWidth <= innerWidth,
            document.querySelector(".hero-photo").getBoundingClientRect()
              .right < innerWidth,
            ...Array.from(
              document.querySelectorAll(
                "article,dialog,button,h1,h2,.roles li",
              ),
              (el) => el.scrollWidth <= el.clientWidth + 1,
            ),
          ])
          .then((list) => list.every(Boolean)),
        true,
        "overflow at " + width,
      );
    await fit();
    await screenshot(name);
    if (name === "desktop" || name === "mobile")
      await screenshot(name + "-full", true);
    console.log(name, "rendered");
    const button = (label) =>
      page.getByRole("button", { name: label, exact: true });
    const dialog = page.locator("dialog");
    const close = async () => {
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "detached" });
    };
    for (const talent of [false, true]) {
      const label = talent ? "Join our network" : "Let's talk";
      await page
        .locator("#home")
        .getByRole("button", { name: label, exact: true })
        .click();
      await dialog.waitFor();
      await fit();
      assert.match(await dialog.innerText(), /Preview mode/);
      if (name === "desktop") {
        if (talent) await page.setViewportSize({ width, height: 1050 });
        await screenshot(talent ? "talent-registration" : "business-inquiry");
        if (talent) await page.setViewportSize({ width, height });
      }
      const submit = button("Check Details");
      await submit.click();
      await dialog.locator(".error").first().waitFor();
      assert.equal(
        await dialog.locator("[aria-invalid=true]").count(),
        talent ? 10 : 7,
      );
      const fill = async (key, value) => dialog.locator("#" + key).fill(value);
      for (const [k, v] of Object.entries({
        name: "Test User",
        email: "invalid",
        position: "Engineer",
        phone: "+62000000000",
        ...(talent
          ? { years: "5", stack: "TypeScript", linkedin: "https://example.org" }
          : { count: "2", company: "Test" }),
      }))
        await fill(k, v);
      const select = async (id) =>
        dialog.locator("#" + id).selectOption({ index: 1 });
      if (talent) {
        await select("availability");
        await select("arrangement");
      } else await select("engagement");
      await submit.click();
      assert.equal(
        await dialog.locator("[aria-invalid=true]").count(),
        talent ? 3 : 1,
      );
      await fill("email", "test@example.org");
      if (talent) {
        await fill("linkedin", "https://www.linkedin.com/in/example");
        const checks = dialog.getByRole("checkbox");
        assert.equal(await checks.count(), 3);
        for (const check of await checks.all())
          assert.equal(await check.isChecked(), false);
        await checks.first().check();
      }
      await submit.click();
      await dialog.getByText(/Validation complete/).waitFor();
      assert.equal(
        await page.evaluate(() => localStorage.length + sessionStorage.length),
        0,
      );
      assert.equal(new URL(page.url()).search, "");
      await close();
      assert.ok(
        await page
          .locator("#home")
          .getByRole("button", { name: label, exact: true })
          .evaluate((el) => el === document.activeElement),
      );
    }
    const openNav = async () => {
      if (width <= 1000) await button("Open navigation").click();
    };
    if (width <= 1000) {
      await openNav();
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#nav").isVisible(), false);
    }
    for (const location of ["header", "footer"]) {
      const links = page.locator(location + " a[href^='/#']");
      for (const a of await links.all()) {
        const hash = (await a.getAttribute("href")).slice(1);
        if (location === "header" && hash !== "#connect" && hash !== "#home")
          await openNav();
        await a.click();
        await page.waitForFunction(
          (hash) => window.location.hash === hash,
          hash,
        );
        assert.ok(
          await page.locator(hash).evaluate((el) => {
            const r = el.getBoundingClientRect();
            return r.top >= 0 && r.top < innerHeight;
          }),
          "unreachable " + hash,
        );
        if (["#companies", "#talents"].includes(hash))
          await page
            .getByRole("tab", {
              name: hash === "#talents" ? "For talent" : "For companies",
              exact: true,
              selected: true,
            })
            .waitFor();
      }
    }
    const talentTab = page.getByRole("tab", {
      name: "For talent",
      exact: true,
    });
    await talentTab.press("ArrowLeft");
    await page.getByText("Share the context").waitFor();
    await talentTab.click();
    await page.getByText("Connect with an employer").waitFor();
    assert.equal(await page.locator(".process ol li").count(), 4);
    for (const trigger of await page.locator(".process .btn,.cta .btn").all()) {
      await trigger.click();
      await dialog.waitFor();
      await button("Close form").click();
    }
    await page.getByRole("link", { name: "Privacy Policy" }).click();
    await page.locator(".policy").waitFor();
    await page.getByText("Return to Stacklane").click();
    await page.locator(".hero").waitFor();
    console.log(name, "forms, privacy, links and tabs passed");
    await page.close();
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(posted, []);
  console.log("No runtime errors or submissions.");
} finally {
  await browser.close();
}
