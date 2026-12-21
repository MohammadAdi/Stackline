import { chromium } from "playwright";
import { existsSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";

const base = process.env.TEST_URL || "http://127.0.0.1:3000";
assert.match(base, /^http:\/\/(127\.0\.0\.1|localhost):\d+$/);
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
  ["small", 360, 800],
  ["compact", 320, 640],
];

async function checkLayout(page, width) {
  const rect = (selector) => page.locator(selector).boundingBox();
  const bottom = (box) => box.y + box.height;
  const right = (box) => box.x + box.width;
  const action = await rect("header .connect");
  const brand = await rect("header .brand");
  assert.ok(
    right(brand) <= action.x && right(action) <= width,
    "Header at " + width,
  );
  if (width <= 1000) {
    const menu = await rect("header .menu");
    assert.ok(action.height >= 44 && menu.height >= 44 && menu.width >= 44);
    assert.ok(right(action) < menu.x && right(menu) <= width);
  } else {
    const nav = await rect("#nav");
    assert.ok(right(brand) <= nav.x && right(nav) <= action.x);
  }
  const lead = await rect("#home .lead");
  const experience = await rect("#home .lead + .credibility");
  const actions = await rect("#home .credibility + .actions");
  const note = await rect("#home .preview-note");
  assert.ok(bottom(lead) <= experience.y && bottom(experience) <= actions.y);
  assert.ok(bottom(actions) <= note.y);
  const hire = await rect("#home .primary");
  const join = await rect("#home .secondary");
  if (join.y > hire.y) {
    assert.ok(
      Math.abs(join.width - hire.width) < 1 && Math.abs(hire.x - join.x) < 1,
    );
  } else assert.ok(right(hire) < join.x);
  assert.equal(
    await page.locator("#what-you-receive dl").getAttribute("aria-labelledby"),
    "sample-label",
  );
  assert.ok(
    bottom(await rect("#sample-label")) <=
      (await rect("#what-you-receive dl")).y,
  );
  if (width <= 640) {
    assert.ok(bottom(note) <= (await rect(".hero-photo")).y);
    assert.ok(
      bottom(await rect("#what-you-receive")) <=
        (await rect("#approach figure")).y,
    );
  }
}

async function checkScrolledForm(dialog, talent) {
  const target = talent
    ? dialog.getByRole("checkbox").last()
    : dialog.locator("textarea");
  const dismiss = dialog.getByRole("button", { name: "Close form" });
  const before = await dismiss.boundingBox();
  assert.ok(before.width >= 44 && before.height >= 44);
  for (const field of [target, dialog.locator("button[type=submit]")]) {
    await field.focus();
    await field.scrollIntoViewIfNeeded();
    assert.ok(
      await field.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const body = el.closest(".dialog-body");
        const area = body.getBoundingClientRect();
        return (
          body.scrollTop > 0 &&
          box.top >= area.top - 1 &&
          box.bottom <= area.bottom + 1 &&
          document.activeElement === el &&
          document.elementFromPoint(
            box.x + box.width / 2,
            box.y + box.height / 2,
          ) === el
        );
      }),
      "Focused control must be reachable below the dialog heading",
    );
    assert.deepEqual(await dismiss.boundingBox(), before);
  }
}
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
    const title = "Stacklane | Boutique Tech Talent Partner";
    assert.equal(await page.title(), title);
    assert.equal(
      await page.locator('meta[property="og:title"]').getAttribute("content"),
      title,
    );
    assert.equal(await page.locator("h1").count(), 1);
    assert.ok(
      await page.evaluate(() => {
        const ids = Array.from(
          document.querySelectorAll("[id]"),
          (el) => el.id,
        );
        return ids.length === new Set(ids).size;
      }),
    );
    assert.equal(await hero.locator("img").count(), 1);
    assert.equal(await hero.locator(".hero-photo img").count(), 1);
    const founder = await page.locator("#about .byline h3").innerText();
    assert.equal(founder, "Mohammad Adi Fadilah");
    assert.match(
      await page.locator("#about").innerText(),
      /Founder & Independent Tech Talent Partner/,
    );
    assert.match(
      await page.locator("#about").innerText(),
      /I personally handle each search and introduction/,
    );
    assert.ok(!(await hero.innerText()).includes(founder));
    assert.equal(
      await hero.locator("h1").textContent(),
      "Tech hiring, made personal.",
    );
    assert.equal(
      await hero.locator(".lead").textContent(),
      "Stacklane helps companies find technology professionals whose experience fits the work ahead. I speak with hiring teams and candidates personally to understand what each side is looking for.",
    );
    assert.equal(await page.locator("#services + #approach").count(), 1);
    assert.match(await hero.innerText(), /software engineer with 10\+ years/);
    assert.match(
      await page.locator("#approach").innerText(),
      /equipment maintenance workflows/,
    );
    assert.equal(
      await page.locator("#sample-label:visible").innerText(),
      "Fictional example",
    );
    assert.equal(
      await page
        .locator("#what-you-receive a, #what-you-receive button")
        .count(),
      0,
    );
    assert.equal(
      await page.locator("#what-you-receive dd").first().innerText(),
      "Business Analyst",
    );
    assert.deepEqual(
      await page.locator("#what-you-receive dt").allTextContents(),
      [
        "Position",
        "Experience",
        "Relevant work",
        "Why this may fit",
        "Worth exploring",
      ],
    );
    assert.equal(await page.locator("main ol").count(), 1);
    assert.equal(
      await page.getByRole("tablist", { name: "How It Works" }).count(),
      1,
    );
    assert.equal(await page.locator(".process ol li").count(), 4);
    const contact = page.locator("#about .contact-links a");
    const partner = page.locator("#partners a");
    assert.equal(
      await page.locator("#partners button, #partners form").count(),
      0,
    );
    if (await contact.count()) {
      assert.equal(await partner.innerText(), "Explore a Partnership");
      assert.equal(
        await partner.getAttribute("href"),
        await contact.first().getAttribute("href"),
      );
      assert.match(
        await partner.getAttribute("href"),
        /^(mailto:|https:\/\/(www\.)?linkedin\.com\/)/,
      );
      assert.equal(await partner.getAttribute("rel"), "noopener noreferrer");
    } else {
      assert.equal(await partner.count(), 0);
      assert.equal(await page.locator(".contact-links").count(), 0);
    }
    for (const location of ["#home", "#steps", "#connect"])
      assert.match(
        await page.locator(location + " .preview-note").innerText(),
        /Preview only.*fictional details.*don’t send or save/,
      );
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
                "article,dialog,.dialog-body,button,h1,h2,h3,.roles li, header .wrap, .deliverables dd, .footer-grid, summary",
              ),
              (el) => el.scrollWidth <= el.clientWidth + 1,
            ),
          ])
          .then((list) => list.every(Boolean)),
        true,
        "overflow at " + width,
      );
    await fit();
    await checkLayout(page, width);
    if (name === "mobile" || name === "small")
      await hero.locator(".preview-note").evaluate((el) => {
        if (el.getBoundingClientRect().bottom > innerHeight)
          throw Error("Preview notice below fold");
      });
    if (name !== "compact") {
      await screenshot(name);
      if (name !== "small") await screenshot(name + "-full", true);
    }
    if (name === "tablet") {
      for (const w of [640, 739, 740, 760, 761, 767, 768, 1000, 1001]) {
        await page.setViewportSize({ width: w, height: 400 });
        await checkLayout(page, w);
        await fit();
        if (w >= 760 && w <= 1000)
          assert.equal(
            await page
              .locator(".process li")
              .nth(1)
              .evaluate((el) => getComputedStyle(el, "::before").display),
            "none",
          );
      }
      await page.setViewportSize({ width, height });
    }
    console.log(name, "rendered");
    const button = (label) =>
      page.getByRole("button", { name: label, exact: true });
    const dialog = page.locator("dialog");
    const close = async () => {
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "detached" });
    };
    for (const talent of [false, true]) {
      const label = talent ? "Join the Talent Network" : "Find Candidates";
      await page
        .locator("#home")
        .getByRole("button", { name: label, exact: true })
        .click();
      await dialog.waitFor();
      assert.equal(
        await dialog.locator("h2").innerText(),
        talent ? "Join the Talent Network" : "Who are you looking for?",
      );
      await fit();
      assert.match(await dialog.innerText(), /Preview mode/);
      if (talent) {
        assert.equal(
          await dialog.getByLabel("Key skills and tools").getAttribute("name"),
          "stack",
        );
        assert.match(
          await dialog.innerText(),
          /Process mapping, Figma, SQL or test automation/,
        );
      } else {
        for (const field of [
          "Position to fill",
          "Number of hires",
          "Additional details",
        ])
          assert.ok(await dialog.getByLabel(field).isVisible());
      }
      if (name === "small")
        await screenshot(talent ? "talent-small" : "business-small");
      if (name === "desktop") {
        if (talent) await page.setViewportSize({ width, height: 1050 });
        await screenshot(talent ? "talent-registration" : "business-inquiry");
        if (talent) await page.setViewportSize({ width, height });
      }
      const submit = button("Check Details");
      await submit.click();
      await dialog.locator(".error").first().waitFor();
      if (width <= 390) {
        await fit();
        await checkScrolledForm(dialog, talent);
      }
      assert.equal(
        await dialog.locator("[aria-invalid=true]").count(),
        talent ? 10 : 7,
      );
      const fill = async (key, value) => dialog.locator("#" + key).fill(value);
      for (const [k, v] of Object.entries({
        name: "Test User",
        email: "invalid",
        position: "Business Analyst",
        phone: "+62000000000",
        ...(talent
          ? {
              years: "5",
              stack: "Process mapping, Figma, SQL or test automation",
              linkedin: "https://example.org",
            }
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
        assert.deepEqual(
          await checks.evaluateAll((nodes) => nodes.map((n) => n.required)),
          [true, false, false],
        );
        for (const check of await checks.all())
          assert.equal(await check.isChecked(), false);
        await checks.first().check();
      }
      await submit.click();
      await dialog
        .getByText("Validation complete. No information was sent or saved.", {
          exact: true,
        })
        .waitFor();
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
    const talentTab = page.getByRole("tab", {
      name: "For Talent",
      exact: true,
    });
    const companyTab = page.getByRole("tab", {
      name: "For Companies",
      exact: true,
    });
    const checkAudience = async (talent) => {
      const selected = talent ? talentTab : companyTab;
      assert.equal(await selected.getAttribute("aria-selected"), "true");
      assert.deepEqual(
        await page.locator("#steps li h3").allTextContents(),
        talent
          ? [
              "Introduce yourself",
              "Set your preferences",
              "Consider an opportunity",
              "Choose your introductions",
            ]
          : [
              "Share your hiring needs",
              "Search and screening",
              "Review your shortlist",
              "Interview and follow up",
            ],
      );
      assert.match(
        await page.locator("#steps").innerText(),
        talent
          ? /You can decline an introduction at any time/
          : /scope and fees are agreed/,
      );
    };
    const checkAction = async (location, talent) => {
      const trigger = page.locator(location).getByRole("button", {
        name: talent ? "Join the Talent Network" : "Find Candidates",
        exact: true,
      });
      await trigger.click();
      await dialog.waitFor();
      assert.equal(
        await dialog.locator("h2").innerText(),
        talent ? "Join the Talent Network" : "Who are you looking for?",
      );
      await button("Close form").click();
      await dialog.waitFor({ state: "detached" });
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
    };
    const navTargets = ["companies", "talents", "how-it-works", "about", "faq"];
    const checkTarget = async (id) => {
      await page.waitForURL(base + "/#" + id);
      if (id === "companies" || id === "talents") {
        await page
          .getByRole("tab", {
            name: id === "talents" ? "For Talent" : "For Companies",
            exact: true,
            selected: true,
          })
          .waitFor();
        await checkAudience(id === "talents");
      }
      await page.waitForFunction((id) => {
        const target = document.getElementById(id)?.getBoundingClientRect();
        return (
          target &&
          target.top >=
            document.querySelector("header").getBoundingClientRect().bottom -
              1 &&
          target.top < innerHeight
        );
      }, id);
    };
    for (const fromPrivacy of [false, true]) {
      for (const [selector, targets] of [
        ["header .brand", ["home"]],
        ["#nav a", navTargets],
        ["header .connect", ["companies"]],
        [
          "footer a[href^='/#']",
          [
            "home",
            ...navTargets,
            "service-0",
            "service-1",
            "service-2",
            "companies",
            "talents",
          ],
        ],
      ]) {
        const links = page.locator(selector);
        assert.equal(await links.count(), targets.length);
        for (const [i, id] of targets.entries()) {
          if (fromPrivacy) {
            await page.goto(base + "/privacy");
            assert.equal(await page.title(), "Privacy Policy | Stacklane");
          }
          if (selector === "#nav a") await openNav();
          const link = links.nth(i);
          assert.equal(await link.getAttribute("href"), "/#" + id);
          await link.click();
          await checkTarget(id);
          if (width <= 1000)
            assert.equal(await page.locator("#nav").isVisible(), false);
        }
      }
    }
    assert.deepEqual(await page.locator("#nav a").allTextContents(), [
      "For Companies",
      "For Talent",
      "How It Works",
      "About",
      "FAQ",
    ]);
    assert.equal(
      await page.locator("header .connect").innerText(),
      "Find Candidates",
    );
    for (const id of [
      "services",
      "approach",
      "what-you-receive",
      "partners",
      "connect",
      "companies",
      "talents",
    ]) {
      await page.goto(base + "/#" + id);
      await page.reload({ waitUntil: "networkidle" });
      await checkTarget(id);
      if (id === "companies" || id === "talents") {
        const talent = id === "talents";
        const box = await page.locator("#steps .btn").boundingBox();
        if (name !== "compact")
          assert.ok(
            box.y >= 0 && box.y + box.height <= height,
            "Process CTA outside viewport at " + width,
          );
        if (talent) {
          await page
            .getByText("What would make your next move worthwhile?")
            .waitFor();
          if (["desktop", "mobile", "small"].includes(name))
            await screenshot("for-talent-" + name);
        }
        await fit();
        await checkAction("#steps", talent);
        await checkAction("#connect", talent);
      }
    }
    for (const [key, talent] of [
      ["ArrowLeft", false],
      ["End", true],
      ["Home", false],
      ["ArrowRight", true],
    ]) {
      await page.getByRole("tab", { selected: true }).press(key);
      await checkAudience(talent);
      assert.equal(
        new URL(page.url()).hash,
        talent ? "#talents" : "#companies",
      );
      assert.ok(
        await page
          .getByRole("tab", { selected: true })
          .evaluate((el) => el === document.activeElement),
      );
    }
    await companyTab.click();
    await checkAudience(false);
    await talentTab.click();
    await checkAudience(true);
    assert.equal(await page.locator("#faq details").count(), 7);
    for (const summary of await page.locator("#faq summary").all()) {
      await summary.press("Enter");
      assert.ok(await summary.evaluate((el) => el.parentElement.open));
      await fit();
      await summary.press("Space");
      assert.ok(await summary.evaluate((el) => !el.parentElement.open));
    }
    await page.getByText("Who can see my profile?").click();
    await page.locator("#faq a").click();
    await page.locator(".policy").waitFor();
    await page.locator("footer .brand").click();
    await checkTarget("home");
    await page
      .locator("footer")
      .getByRole("link", { name: "Privacy Policy" })
      .click();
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
