const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  const url = "file://" + process.cwd() + "/dist/index.html";
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 1200));

  const shots = [0, 900, 1800, 3000, 4400, 6000, 7600, 9200];
  for (let i = 0; i < shots.length; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), shots[i]);
    await new Promise((r) => setTimeout(r, 900));
    await page.screenshot({ path: `/tmp/d${i}.png` });
  }

  const h = await page.evaluate(() => document.body.scrollHeight);
  console.log("page height", h);

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: "/tmp/m0.png" });
  await page.evaluate(() => window.scrollTo(0, 700));
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: "/tmp/m1.png" });

  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  console.log("errors", errs);
  await browser.close();
})();
